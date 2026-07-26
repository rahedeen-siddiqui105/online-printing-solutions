function changeColor(element) {
    element.style.color = '#F26522'; // Orange color on hover
}
/* ============================================================
   GO BACK FUNCTION
   ============================================================ */
function changePage() {
    window.history.back();
}


function resetColor(element) {
    element.style.color = '#FFFFFF'; // Reset to white on mouse out
}

       // Newsletter subscribe handler
        function handleSubscribe(e) {
            e.preventDefault();
            const input = e.target.querySelector('input');
            const email = input.value;
            alert('Thank you for subscribing with: ' + email);
            input.value = '';
        }

     const backToTopBtn = document.getElementById('backToTop');

if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


/* ============================================================
   WRITE A REVIEW - ADD & SAVE FUNCTIONALITY
   ============================================================ */

// Get form elements (only run on reviews.html)
const reviewForm = document.querySelector('.modal-content form');
const reviewsGrid = document.querySelector('.row.g-4');

// Only run if we're on the reviews page
if (reviewForm && reviewsGrid) {

    // Initialize - Load reviews from localStorage on page load
    function loadReviewsFromStorage() {
        const storedReviews = JSON.parse(localStorage.getItem('customerReviews')) || [];
        storedReviews.forEach(review => {
            addReviewCard(review);
        });
    }

    // Add review card to page
    function addReviewCard(review) {
        const reviewHTML = `
            <div class="col-md-6 col-lg-4">
                <div class="review-card p-4 rounded-4 h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <span class="stars">${review.stars}</span>
                            <small class="text-white-50">Just now</small>
                        </div>
                        <p class="review-text mb-4">
                            "${review.text}"
                        </p>
                    </div>
                    <div class="client-info d-flex align-items-center gap-3 pt-3 border-top border-secondary">
                        <div class="client-avatar">${review.name.charAt(0).toUpperCase()}</div>
                        <div>
                            <h6 class="mb-0 text-white fw-bold">${review.name}</h6>
                            <small class="text-white-50">Happy Client</small>
                        </div>
                    </div>
                </div>
            </div>
        `;
        reviewsGrid.insertAdjacentHTML('beforeend', reviewHTML);
    }

    // Handle form submission
    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const nameInput = this.querySelector('input[type="text"]');
        const ratingSelect = this.querySelector('select');
        const reviewTextarea = this.querySelector('textarea');
        
        const name = nameInput.value.trim();
        const rating = ratingSelect.value;
        const text = reviewTextarea.value.trim();
        
        // Validate
        if (!name || !text) {
            alert('Please fill in all fields');
            return;
        }
        
        // Create star rating
        const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
        
        // Create review object
        const newReview = {
            name: name,
            stars: stars,
            text: text,
            date: new Date().toLocaleDateString()
        };
        
        // Add to page
        addReviewCard(newReview);
        
        // Save to localStorage
        const storedReviews = JSON.parse(localStorage.getItem('customerReviews')) || [];
        storedReviews.unshift(newReview);
        localStorage.setItem('customerReviews', JSON.stringify(storedReviews));
        
        // Reset form & close modal
        this.reset();
        const modal = bootstrap.Modal.getInstance(document.getElementById('addReviewModal'));
        modal.hide();
        
        // Show success message
        alert('✅ Review added successfully!');
    });

    // Load reviews when page loads
    document.addEventListener('DOMContentLoaded', loadReviewsFromStorage);

}
 