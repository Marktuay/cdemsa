document.addEventListener('DOMContentLoaded', () => {
    // --- MODAL FUNCTIONALITY ---
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    const captionText = document.getElementById("caption");
    const closeBtn = document.getElementsByClassName("close")[0];
    const viewMoreBtns = document.querySelectorAll('.btn-course');

    if (modal && viewMoreBtns.length > 0) {
        viewMoreBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                
                const card = e.target.closest('.course-card');
                const img = card.querySelector('.course-image');
                
                // Get full title text
                const h2 = card.querySelector('h2').innerText;
                const h3 = card.querySelector('h3').innerText;
                
                modal.style.display = "block";
                modalImg.src = img.src;
                captionText.innerHTML = `${h2} ${h3}`;
            });
        });

        if (closeBtn) {
            closeBtn.onclick = function() {
                modal.style.display = "none";
            }
        }

        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }
});
