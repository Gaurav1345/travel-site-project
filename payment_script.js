function processPayment() {
    var cardNumber = document.getElementById('cardNumber').value;
    var expiryDate = document.getElementById('expiryDate').value;
    var cvv = document.getElementById('cvv').value;

    // Perform client-side validation here

    // Create a payment object
    var paymentData = {
        cardNumber: cardNumber,
        expiryDate: expiryDate,
        cvv: cvv,
        timestamp: new Date().toISOString()
    };

    // Save payment data to Firebase
    firebase.database().ref('payments').push(paymentData)
        .then(function () {
            alert('Payment successful!');
        })
        .catch(function (error) {
            console.error('Error saving payment data: ', error);
            alert('Payment failed. Please try again.');
        });
}
