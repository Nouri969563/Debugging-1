function showSection(sectionId) {
    
    document.querySelectorAll('.role-section').forEach(sec => sec.style.display = 'none');
 
    document.getElementById(sectionId).style.display = 'block';
    
}

// Toggle Credit Fields based on "Trusted Buyer" status [4, 5]
document.getElementById('isCredit').addEventListener('change', function() {
    const fields = document.getElementById('creditFields');
    fields.style.display = this.checked ? 'block' : 'none';
});

// Handle Procurement Form (Manager only) [1, 3]
document.getElementById('procurementForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // Logic to save to MongoDB via Node.js would go here
    alert("Produce logged. Stock updated.");
});

// Handle Sales Form Validation [1, 4, 5]
document.getElementById('salesForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const amountPaid = document.getElementById('sPaid').value;
    const buyerName = document.getElementById('sBuyer').value;

    // Rule: Amount paid not less than 5 characters [4]
    if (amountPaid.length < 5) {
        alert("Error: Amount must be at least 5 digits.");
        return;
    }

    // Rule: Buyer name not less than 2 characters [4]
    if (buyerName.length < 2) {
        alert("Error: Buyer name too short.");
        return;
    }

    alert("Sale processed. Tonnage reduced in stock.");
});