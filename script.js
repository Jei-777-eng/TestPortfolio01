document.addEventListener('DOMContentLoaded', () => {
    const profileUpload = document.getElementById('profile-upload');
    const profileDisplay = document.getElementById('profile-display');
    const projectImgUpload = document.getElementById('project-img-upload');
    const saveBtn = document.getElementById('save-btn');
    const saveStatus = document.getElementById('save-status');
    const addSkillBtn = document.getElementById('add-skill-btn');
    const addProjectBtn = document.getElementById('add-project-btn');
    const skillsList = document.getElementById('skills-list');
    const projectsGrid = document.getElementById('projects-grid');

    let currentProjectCardForImage = null;

    // Load saved data
    loadProfileData();

    // Handle Profile Image Upload
    profileUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                profileDisplay.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // Handle Project Image Upload
    projectsGrid.addEventListener('click', (e) => {
        const cover = e.target.closest('.project-cover');
        if (cover) {
            currentProjectCardForImage = cover.querySelector('img');
            projectImgUpload.click();
        }

        if (e.target.classList.contains('remove-project')) {
            if (confirm('คุณต้องการลบผลงานนี้ใช่หรือไม่?')) {
                e.target.closest('.project-card').remove();
            }
        }
    });

    projectImgUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file && currentProjectCardForImage) {
            const reader = new FileReader();
            reader.onload = function(event) {
                currentProjectCardForImage.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // Handle Skills
    addSkillBtn.addEventListener('click', () => addSkillElement());

    skillsList.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-skill')) {
            e.target.parentElement.remove();
        }
    });

    // Handle Add Project
    addProjectBtn.addEventListener('click', () => addProjectElement());

    // Handle Save Button
    saveBtn.addEventListener('click', () => {
        saveProfileData();
        saveStatus.textContent = 'บันทึกสำเร็จ!';
        setTimeout(() => {
            saveStatus.textContent = '';
        }, 2000);
    });

    function saveProfileData() {
        const data = {
            name: document.getElementById('user-name').innerHTML,
            subtitle: document.getElementById('user-subtitle').innerHTML,
            about: document.getElementById('about-text').innerHTML,
            contactEmail: document.getElementById('contact-email').innerHTML,
            contactLinkedin: document.getElementById('contact-linkedin').innerHTML,
            profileImage: profileDisplay.src,
            skills: [],
            projects: []
        };

        // Save Skills
        document.querySelectorAll('.skill-item span[contenteditable="true"]').forEach(el => {
            data.skills.push(el.innerHTML);
        });

        // Save Projects
        document.querySelectorAll('.project-card').forEach(card => {
            data.projects.push({
                title: card.querySelector('h3').innerHTML,
                description: card.querySelector('p').innerHTML,
                image: card.querySelector('img').src
            });
        });

        localStorage.setItem('portfolioDataV2', JSON.stringify(data));
    }

    function loadProfileData() {
        // 1. ลองดึงข้อมูลจากรูปแบบใหม่ก่อน (V2)
        let savedData = localStorage.getItem('portfolioDataV2');
        let data = savedData ? JSON.parse(savedData) : null;

        // 2. ถ้าไม่มีข้อมูล V2 ให้ลองดึงจากรูปแบบเก่า (Legacy)
        if (!data) {
            const legacyDataRaw = localStorage.getItem('portfolioData');
            if (legacyDataRaw) {
                const legacyData = JSON.parse(legacyDataRaw);
                data = {
                    name: legacyData['user-name'] || legacyData['edit-item-0'],
                    subtitle: legacyData['user-subtitle'] || legacyData['edit-item-1'],
                    about: legacyData['about-text'] || legacyData['edit-item-2'],
                    contactEmail: legacyData['contact-email'],
                    contactLinkedin: legacyData['contact-linkedin'],
                    profileImage: localStorage.getItem('profileImage'),
                    skills: [], // ข้อมูลเก่าเป็นแบบรายการคงที่
                    projects: [] // ข้อมูลเก่าเป็นแบบรายการคงที่
                };
                console.log('Restored data from legacy storage');
            }
        }

        if (!data) return;
        
        // นำข้อมูลลง Element
        if (data.name) document.getElementById('user-name').innerHTML = data.name;
        if (data.subtitle) document.getElementById('user-subtitle').innerHTML = data.subtitle;
        if (data.about) document.getElementById('about-text').innerHTML = data.about;
        if (data.contactEmail) document.getElementById('contact-email').innerHTML = data.contactEmail;
        if (data.contactLinkedin) document.getElementById('contact-linkedin').innerHTML = data.contactLinkedin;
        
        const savedImage = data.profileImage || localStorage.getItem('profileImage');
        if (savedImage) profileDisplay.src = savedImage;

        // Load Skills
        if (data.skills && data.skills.length > 0) {
            skillsList.innerHTML = '';
            data.skills.forEach(skill => {
                addSkillElement(skill);
            });
        }

        // Load Projects
        if (data.projects && data.projects.length > 0) {
            projectsGrid.innerHTML = '';
            data.projects.forEach(project => {
                addProjectElement(project.title, project.description, project.image);
            });
        }
    }

    // ฟังก์ชันช่วยสร้าง Element
    function addSkillElement(text = 'ทักษะใหม่') {
        const li = document.createElement('li');
        li.className = 'skill-item';
        li.innerHTML = `
            <span contenteditable="true">${text}</span>
            <a href="skill-detail.html?name=${encodeURIComponent(text)}" class="skill-link" title="อ่านเพิ่มเติม">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>
            <span class="remove-skill">&times;</span>
        `;
        skillsList.appendChild(li);
    }

    function addProjectElement(title = 'ชื่อผลงานใหม่', desc = 'คำอธิบาย...', img = 'https://via.placeholder.com/400x200') {
        const div = document.createElement('div');
        div.className = 'project-card';
        div.innerHTML = `
            <button class="remove-project">&times;</button>
            <div class="project-cover">
                <img src="${img}" alt="Project Cover">
                <div class="project-cover-overlay">เปลี่ยนภาพปก</div>
            </div>
            <div class="project-info">
                <h3 contenteditable="true">${title}</h3>
                <p contenteditable="true">${desc}</p>
                <a href="project-detail.html?title=${encodeURIComponent(title)}" class="btn-link">ดูรายละเอียดโปรเจกต์ &rarr;</a>
            </div>
        `;
        projectsGrid.appendChild(div);
    }

    // --- Transition/Reveal Effect on Scroll ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

});
