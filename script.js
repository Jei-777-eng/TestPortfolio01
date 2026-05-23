document.addEventListener('DOMContentLoaded', () => {
    const profileUpload = document.getElementById('profile-upload');
    const profileDisplay = document.getElementById('profile-display');
    const saveBtn = document.getElementById('save-btn');
    const saveStatus = document.getElementById('save-status');

    // Load saved data from localStorage
    loadProfileData();

    // Handle Image Upload
    profileUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                profileDisplay.src = event.target.result;
                // Save image to localStorage (Note: size limits apply)
                try {
                    localStorage.setItem('profileImage', event.target.result);
                } catch (error) {
                    console.warn('Image too large to save in localStorage');
                }
            };
            reader.readAsDataURL(file);
        }
    });

    // Handle Save Button
    saveBtn.addEventListener('click', () => {
        saveProfileData();
        saveStatus.textContent = 'บันทึกสำเร็จ!';
        setTimeout(() => {
            saveStatus.textContent = '';
        }, 2000);
    });

    function saveProfileData() {
        const editableElements = document.querySelectorAll('[contenteditable="true"]');
        const data = {};
        
        editableElements.forEach((el, index) => {
            // Using a combination of ID and index to ensure unique keys
            const key = el.id || `edit-item-${index}`;
            data[key] = el.innerHTML;
        });

        localStorage.setItem('portfolioData', JSON.stringify(data));
        
        // Also save image if not already handled
        localStorage.setItem('profileImage', profileDisplay.src);
    }

    function loadProfileData() {
        const savedData = localStorage.getItem('portfolioData');
        const savedImage = localStorage.getItem('profileImage');

        if (savedData) {
            const data = JSON.parse(savedData);
            Object.keys(data).forEach(key => {
                const el = document.getElementById(key);
                if (el) {
                    el.innerHTML = data[key];
                } else {
                    // Fallback for elements without ID (using index)
                    if (key.startsWith('edit-item-')) {
                        const index = parseInt(key.replace('edit-item-', ''));
                        const editableElements = document.querySelectorAll('[contenteditable="true"]');
                        if (editableElements[index]) {
                            editableElements[index].innerHTML = data[key];
                        }
                    }
                }
            });
        }

        if (savedImage) {
            profileDisplay.src = savedImage;
        }
    }
});
