// Smooth scroll to sections
function scrollTo(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Toggle FAQ items
function toggleFaq(element) {
    const faqItem = element.parentElement;
    faqItem.classList.toggle('active');
}

// Checkout functionality
let selectedPlan = '';
let selectedPrice = 0;

function goToCheckout(planName, price) {
    selectedPlan = planName;
    selectedPrice = price;
    
    const modal = document.getElementById('checkoutModal');
    const checkoutInfo = document.getElementById('checkoutInfo');
    
    checkoutInfo.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
                <h3 style="margin: 0; font-size: 18px;">${planName} Plan</h3>
                <p style="margin: 5px 0 0 0; color: #cbd5e1;">Duration: ${getDuration(planName)}</p>
            </div>
            <div style="text-align: right;">
                <p style="margin: 0; font-size: 28px; color: #06b6d4; font-weight: bold;">$${price.toFixed(2)}</p>
            </div>
        </div>
    `;
    
    modal.classList.add('show');
}

function getDuration(planName) {
    const durations = {
        'Monthly': '1 Month',
        'Quarterly': '3 Months',
        '6 Months': '6 Months',
        'Annual': '12 Months'
    };
    return durations[planName] || planName;
}

function closeCheckout() {
    const modal = document.getElementById('checkoutModal');
    modal.classList.remove('show');
    document.getElementById('checkoutForm').reset();
}

function submitOrder(event) {
    event.preventDefault();
    
    const form = document.getElementById('checkoutForm');
    const name = form.elements['name'].value;
    const email = form.elements['email'].value;
    const phone = form.elements['phone'].value;
    
    // Create order details
    const orderDetails = `
Customer Order Request

Name: ${name}
Email: ${email}
Phone: ${phone}

Plan: ${selectedPlan}
Price: $${selectedPrice.toFixed(2)}

Payment Method: Cash on Delivery

Please contact the customer with payment instructions.
    `.trim();
    
    // Send email via mailto
    const mailtoLink = `mailto:sales@iptvlion.shop?subject=New Lion TV Order from ${name}&body=${encodeURIComponent(orderDetails)}`;
    window.location.href = mailtoLink;
    
    // Show success message
    setTimeout(() => {
        alert('Thank you for your order! We will contact you shortly with payment instructions.');
        closeCheckout();
        form.reset();
    }, 500);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('checkoutModal');
    if (event.target === modal) {
        closeCheckout();
    }
}

// Add smooth scroll behavior for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
