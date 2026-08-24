// Function to copy email to clipboard and show a popup alert
function copyEmail() {
    const email = 'emilykschmidt1@gmail.com'; // Email to copy
    navigator.clipboard.writeText(email).then(function() {
        // Show success message using a popup alert
        alert('Email ' + email + ' copied to clipboard!');
    }).catch(function(error) {
        console.error('Error copying text: ', error);
    });
}

// Add event listener to the email copy button
document.getElementById('copyEmailButton').addEventListener('click', function() {
    copyEmail();
});