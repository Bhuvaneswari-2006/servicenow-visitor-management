function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    // If the form is loading or the field is cleared, do nothing
    if (isLoading || newValue === '') {
        return;
    }

    // Check if the Status is changed to "Checked In"
    // Note: Replace 'checked_in' with the exact choice value you used
    if (newValue == 'Checked In') {
        
        // Use the modern g_scratchpad or a simple GlideAjax for precise server time,
        // but for a beginner UI script, we can pull the current client/browser date/time:
        var today = new Date();
        
        // Format date/time to match ServiceNow's default format (YYYY-MM-DD HH:MM:SS)
        var formatDateTime = today.getFullYear() + '-' + 
                             String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                             String(today.getDate()).padStart(2, '0') + ' ' + 
                             String(today.getHours()).padStart(2, '0') + ':' + 
                             String(today.getMinutes()).padStart(2, '0') + ':' + 
                             String(today.getSeconds()).padStart(2, '0');

        // Set the value of your Check-In Time field
        g_form.setValue('u_check_in_time', formatDateTime);
    }
}