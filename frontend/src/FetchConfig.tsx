/**
 * Fetch Configuration Component
 * 
 * This component provides a user interface for fetching configuration data
 * from the backend API by configuration ID.
 */

import { Fragment, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

/**
 * FetchConfig Component
 * 
 * Allows users to input a configuration ID and fetch the corresponding
 * configuration data from the backend API. Displays the data in a grid
 * format or shows error messages if the fetch fails.
 * 
 * @returns {JSX.Element} The fetch configuration page component
 */
const FetchConfig = () => {
    // State for storing the configuration ID input
    const [configId, setConfigId] = useState<string>('')

    // State for storing the fetched configuration data (2D string array)
    const [configData, setConfigData] = useState<[[string]] | null>(null)

    // State for storing error or status messages
    const [message, setMessage] = useState<string>('')

    // Backend API base URL
    const apiUrl = 'http://localhost:8080/api/configurations'

    /**
     * Handles the form submission to fetch configuration data
     * 
     * Makes an HTTP GET request to the backend API with the provided
     * configuration ID. Updates state based on success or failure.
     */
    const handleSubmit = async () => {
        try {
            // Make GET request to fetch configuration by ID
            const response = await axios.get(`${apiUrl}/${configId}`);

            // Store the fetched data and clear any previous error messages
            setConfigData(response.data.data);
            setMessage(''); // Clear previous message
        } catch (error: any) {
            // Log error and update UI with error message
            console.error('Error fetching config:', error.response.data.message);
            setMessage('Error fetching config: ' + error.response.data.message);
            setConfigData(null); // Clear previous data
        }
    }

    return (
        <div className="page-container">
            <div className="page-content">
                {/* Navigation back to home page */}
                <Link to="/" className="back-home">← Back to Home</Link>

                {/* Page title */}
                <h1 className="page-title">📋 Fetch Configuration</h1>

                {/* Form for inputting configuration ID */}
                <form className='fetch-config-form'>
                    <label htmlFor='configId' className='fetch-config-label'>
                        <span>Configuration ID:</span>
                        <input
                            type="text"
                            name="configId"
                            placeholder="Enter configuration ID (e.g., qwertyuiop)"
                            value={configId}
                            onChange={e => setConfigId(e.target.value)}
                        />
                    </label>

                    {/* Submit button to trigger fetch operation */}
                    <button type='button' onClick={handleSubmit} className='fetch-config-button'>
                        🔍 Fetch Configuration
                    </button>
                </form>

                {/* Information text explaining the functionality */}
                <div className="info-text">
                    Enter a configuration ID and click "Fetch Configuration" to retrieve the data from the API endpoint: <code>{apiUrl}/&#123;id&#125;</code>
                </div>

                {/* Results section - shown only when there's data or an error message */}
                {(configData || message) && (
                    <div className="results-section">
                        <h2 className="results-title">Results from: {apiUrl}/{configId}</h2>

                        {/* Display configuration data if available */}
                        {configData && (<div className="config-data">
                            {configData.map((item: string[], row: number) => (
                                <Fragment key={row}>
                                    {/* Display each item in the row */}
                                    {item && item.map((value: string, col: number) => (
                                        <span
                                            key={col}
                                            style={{ gridRow: row + 1, gridColumn: col + 1 }}
                                            className='config-item'
                                        >
                                            {value}
                                        </span>
                                    ))}
                                </Fragment>
                            ))}
                        </div>)}

                        {/* Display error message if any */}
                        {message && <div className='error-message'>{message}</div>}
                    </div>
                )}
            </div>
        </div>
    )
}

export default FetchConfig
