/**
 * Update Configuration Remark Component
 * 
 * This component provides a user interface for updating the remark field
 * of a specific configuration.
 */

import { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

/**
 * UpdateConfig Component
 * 
 * Allows users to update the remark field of a configuration by providing
 * the configuration ID and new remark text. Provides visual feedback for
 * successful updates or errors.
 * 
 * @returns {JSX.Element} The update configuration remark page component
 */
const UpdateConfig = () => {
    // State for storing the configuration ID input
    const [configId, setConfigId] = useState<string>('')

    // State for storing the new remark text
    const [remark, setRemark] = useState<string>('')

    // State for storing response messages (success or error)
    const [message, setMessage] = useState<string>('')

    // State for tracking whether the last operation was successful
    const [isSuccess, setIsSuccess] = useState<boolean>(false)

    // Backend API base URL
    const apiUrl = 'http://localhost:8080/api/configurations'

    /**
     * Handles the form submission to update configuration remark
     * 
     * Makes an HTTP PUT request to the backend API with the configuration ID
     * and new remark. Updates state based on success or failure of the operation.
     */
    const handleSubmit = async () => {
        try {
            // Make PUT request to update the configuration remark
            const response = await axios.put(`${apiUrl}/${configId}`, { newRemark: remark });

            // Update state with success message and success flag
            setMessage(response.data.message);
            setIsSuccess(true);
        } catch (error: any) {
            // Log error and update UI with error message
            console.error('Error updating config:', error.response?.data?.message);
            setMessage('Error updating config: ' + (error.response?.data?.message || error.message));
            setIsSuccess(false);
        }
    }

    return (
        <div className="page-container">
            <div className="page-content">
                {/* Navigation back to home page */}
                <Link to="/" className="back-home">← Back to Home</Link>

                {/* Page title */}
                <h1 className="page-title">✏️ Update Configuration Remark</h1>

                {/* Form for inputting configuration ID and new remark */}
                <form className='update-config-form'>
                    {/* Configuration ID input field */}
                    <label htmlFor='configId' className='update-config-label'>
                        <span>Configuration ID:</span>
                        <input
                            type="text"
                            name="configId"
                            placeholder="Enter configuration ID to update"
                            value={configId}
                            onChange={e => setConfigId(e.target.value)}
                        />
                    </label>

                    {/* New remark textarea field */}
                    <label htmlFor='remark' className='update-config-label'>
                        <span>New Remark:</span>
                        <textarea
                            name="remark"
                            placeholder="Enter the new remark text..."
                            value={remark}
                            onChange={e => setRemark(e.target.value)}
                        />
                    </label>

                    {/* Submit button - disabled if required fields are empty */}
                    <button
                        type='button'
                        onClick={handleSubmit}
                        className='update-config-button'
                        disabled={!configId || !remark}
                    >
                        💾 Update Remark
                    </button>
                </form>

                {/* Information text explaining the functionality */}
                <div className="info-text">
                    Enter a configuration ID and new remark, then click "Update Remark" to send a PUT request to: <code>{apiUrl}/&#123;id&#125;</code>
                </div>

                {/* Results section - shown only when there's a response message */}
                {message && (
                    <div className="results-section">
                        <h2 className="results-title">PUT: {apiUrl}/{configId}</h2>
                        {/* Display success or error message with appropriate styling */}
                        <div className={isSuccess ? 'success-message' : 'error-message'}>
                            {message}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default UpdateConfig