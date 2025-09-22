// Parallaxx

document.addEventListener("scroll", function () {
    const parallax = document.querySelector(".parallax-js");
    let offset = window.pageYOffset;
    parallax.style.backgroundPositionY = offset * 0.5 + "px";
});




function register() {
    let name = document.getElementById('modelName').value
    let year = document.getElementById('modelYear').value
    let regno = document.getElementById('registrationNumber').value

    if (!name || !year || !regno) {
        alert('Please fill in all fields');
        return;
    }

    localStorage.setItem('ModelName', name);
    localStorage.setItem('ModelYear', year);
    localStorage.setItem('RegistrationNumber', regno);

    console.log(name);
    console.log(year);
    console.log(regno);

    alert('Registered Successfully');

    document.getElementById('modelName').value = '';
    document.getElementById('modelYear').value = '';
    document.getElementById('registrationNumber').value = '';

}

function clearForm() {
    document.getElementById('modelName').value = '';
    document.getElementById('modelYear').value = '';
    document.getElementById('registrationNumber').value = '';
}




function retrive() {

    let regNoInput = document.getElementById('regNumber').value.trim();
    let storedRegNo = localStorage.getItem('RegistrationNumber');

    if (!regNoInput) {
        alert('Please enter a registration number.');
        return;
    }

    let resultDiv = document.getElementById('result');

    if (storedRegNo === null) {
        resultDiv.innerHTML = `
            <h3 class="mb-4 text-center">Details</h3>
            <div class="alert alert-warning">No vehicle registered yet.</div>
        `;
        return;
    }

    if (regNoInput === storedRegNo) {
        let modelName = localStorage.getItem('ModelName');
        let modelYear = localStorage.getItem('ModelYear');

        resultDiv.innerHTML = `
            <h3 class="mb-4 text-center">Details</h3>
            <div class="mb-3"><strong>Model Name:</strong> ${modelName}</div>
            <div class="mb-3"><strong>Model Year:</strong> ${modelYear}</div>
            <div class="mb-3"><strong>Registration Number:</strong> ${storedRegNo}</div>
        `;
    } else {
        resultDiv.innerHTML = `
            <h3 class="mb-4 text-center">Details</h3>
            <div class="alert alert-danger">Vehicle not found for Registration Number: ${regNoInput}</div>
        `;
    }
    document.getElementById('regNumber').value = '';

}




function removeCar() {
    let regNoInput = document.getElementById('registrationNo').value.trim();
    let storedRegNo = localStorage.getItem('RegistrationNumber');

    if (!regNoInput) {
        alert('Please enter a registration number.');
        return;
    }

    if (!storedRegNo) {
        alert('No vehicle registered yet.');
        return;
    }

    if (regNoInput === storedRegNo) {
        localStorage.removeItem('ModelName');
        localStorage.removeItem('ModelYear');
        localStorage.removeItem('RegistrationNumber');
        alert('Vehicle removed successfully!');
        document.getElementById('registrationNo').value = '';
    } else {
        alert('No vehicle found with this registration number.');
    }
}