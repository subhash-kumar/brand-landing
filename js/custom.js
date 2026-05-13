$(document).ready(function () {
    // Show modal on button click
    $('.explore-btn').click(function () {
        $('#popupModal').modal('show');
    });

    $('.tuition-fee').click(function () {
        $('#popupModalfee').modal('show');
    });
    $('.img-popup').click(function () {
        $('#popupModal').modal('show');
    });

    $('.computer-science-popup').click(function () {
        $('#popupModal02').modal('show');
    });
    $('.computer-science-popup03').click(function () {
        $('#popupModal03').modal('show');
    });
    $('.computer-science-popup04').click(function () {
        $('#popupModal04').modal('show');
    });
    $('.computer-science-popup05').click(function () {
        $('#popupModal05').modal('show');
    });
    $('.computer-science-popup06').click(function () {
        $('#popupModal06').modal('show');
    });
    $('.computer-science-popup07').click(function () {
        $('#popupModal07').modal('show');
    });
    $('.computer-science-popup08').click(function () {
        $('#popupModal08').modal('show');
    });
    $('.computer-science-popup09').click(function () {
        $('#popupModal09').modal('show');
    });
    $('.computer-science-popup10').click(function () {
        $('#popupModal10').modal('show');
    });
    $('.computer-science-popup11').click(function () {
        $('#popupModal11').modal('show');
    });
    $('.computer-science-popup12').click(function () {
        $('#popupModal12').modal('show');
    });
    $('.computer-science-popup13').click(function () {
        $('#popupModal13').modal('show');
    });
    $('.computer-science-popup14').click(function () {
        $('#popupModal14').modal('show');
    });
    $('.computer-science-popup15').click(function () {
        $('#popupModal15').modal('show');
    });
    $('.computer-science-popup16').click(function () {
        $('#popupModal16').modal('show');
    });
    $('.computer-science-popup17').click(function () {
        $('#popupModal17').modal('show');
    });

});


// courses popup modal js

// / courses popup modal js end

// ====================


// Function to handle form submission
async function handleSubmit(event) {
    event.preventDefault(); // Prevent the default form submission behavior

    const form = event.target; // Get the form element
    const formData = new FormData(form); // Create FormData object to collect form data

    // Convert FormData to a plain object
    const data = Object.fromEntries(formData.entries());
    if (data.utm_campaignid) {
        data.utm_campaignid = Number(data.utm_campaignid); // Ensure it's a number
    }
    if (data.utm_adgroupid) {
        data.utm_adgroupid = Number(data.utm_adgroupid); // Ensure it's a number
    }


    try {
        const response = await fetch('https://qifpekjpw2.execute-api.us-east-1.amazonaws.com/default/addLead', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json', // Set content type to JSON
            },
            body: JSON.stringify(data), // Convert data to JSON string
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json(); // Parse the response
        console.log('Success:', result); // Handle success
        if (response.ok) {
            // Redirect to the thank you page
            window.location.href = "https://www.nimsuniversity.org/thankyou.php";
        }
        // alert('Form submitted successfully!');
    } catch (error) {
        console.error('Error:', error.message); // Handle errors
        alert('This name, number, and email are already registered. Please use a different one');
    }
}

// Attach the event listener to the form
// const form = document.querySelectorAll('myForm');
// form.addEventListener('submit', handleSubmit);
$(document).ready(function () {
    var urlParams = new URLSearchParams(window.location.search);
    $('input[name="pageUrl"]').val(window.location.href);
    $('input[name="utm_adgroupid"]').val(urlParams.get('utm_adgroupid'));
    $('input[name="utm_source"]').val(urlParams.get('utm_source'));
    $('input[name="utm_medium"]').val(urlParams.get('utm_medium'));
    $('input[name="utm_creativeid"]').val(urlParams.get('utm_creativeid'));
    $('input[name="utm_device"]').val(urlParams.get('utm_device'));
    $('input[name="utm_network"]').val(urlParams.get('utm_network'));
    $('input[name="utm_campaignid"]').val(urlParams.get('utm_campaignid'));
    $('input[name="utm_campaign"]').val(urlParams.get('utm_campaign'));
    $('input[name="utm_matchtype"]').val(urlParams.get('utm_matchtype'));
    $('input[name="utm_keyword"]').val(urlParams.get('utm_keyword'));
    $('input[name="utm_placement"]').val(urlParams.get('utm_placement'));
    var formsRef = document.querySelectorAll("form");

    formsRef.forEach((form) => {
        form.addEventListener("submit", handleSubmit);
    });
});



// =====================
