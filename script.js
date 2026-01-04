const buildImagePaths = (rootFolder, projectFolder, files) => {
    return files.map(file => `images/${rootFolder}/${projectFolder}/${file}`);
};

const imageLibrary = {
    project1: buildImagePaths('digital', 'project1', ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg']),
    project2: buildImagePaths('digital', 'project2', ['3.jpg', '4.jpg', '5.jpg']),
    project3: buildImagePaths('digital', 'project3', ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg']),
    project4: buildImagePaths('digital', 'project4', ['1.jpg', '2.jpg', '3.jpg', '4.jpg']),
    project5: buildImagePaths('digital', 'project5', ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg']),
    project6: buildImagePaths('digital', 'project6', ['1.jpg', '2.jpg']),
    project7: buildImagePaths('digital', 'project7', ['1.jpg', '2.jpg', '3.jpg']),
    project8: buildImagePaths('digital', 'project8', ['1.jpg', '2.jpg', '3.jpg']),
    project9: buildImagePaths('digital', 'project9', ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg']),
    project10: buildImagePaths('analogue', 'project10', ['1.jpg', '2.jpg', '3.jpg'])
};

class Portfolio {
    constructor() {
        this.currentSection = 'work';
        this.currentImageIndex = 0;
        this.currentProjectIndex = 0;
        this.totalImages = 6;
        this.dots = [];
        this.isListView = false;
        this.currentImageSet = [];
        this.currentProjectTitle = '';
        
        this.workExperience = [
            {
                title: 'BERNI',
                description: 'studioberni',
                role: 'Digital Design studio',
                details: 'UX/UI, Graphic Design, Product Design, Web Design & Development',
                date: 'September 2020 - present'
            },
            {
                title: 'De Gruyter Brill',
                description: 'UX designer at academic publisher',
                role: 'UX Designer',
                details: 'UX/UI design, automated front-end testing, accessibility testing, web development, user research, prototyping, usability testing,DH2C project collaboration on connecting historical researchers with digital humanities tools, workshops and presentations',
                date: 'May 2025 - present'
            },
            {
                title: 'Then We Take Berlin',
                description: 'production management and archive for creative agency for moving images',
                role: 'production management and digital archive',
                details: 'production management for TV and cinema Trailer production, digital archive, web experience',
                date: 'September 2022- September 2024'
            },
               {
                title: 'KBB',
                description: 'art mediation, exhibition support',
                details: 'art mediation, visitor service at Haus der Kulturen der Welt, Silent Green Kulturquartier, Akademie der Künster, ',
                date: 'August 2021- February 2022'
            },
            {
                title: 'Calzoleria Rivolta Milan',
                description: 'tradtional italian shoemaker',
                role: 'internship archive',
                details: 'sample handling, archival research, digitization, database management, web presentation',
                date: 'January 2017- April 2017'
            }
        ];
        
        this.education = [
            {
                title: 'LMU München',
                description: 'Master of Arts, Digital Cultural Heritage Studies',
                role: 'computational methods in cultural heritage preservation',
                details: 'open linked data, Machine Learning, 2D/3D modeling, AR/VR, GIS, photogrammetry, archival research, mueseum studies',
                date: '2025- expected 2027'
            },
            {
                title: 'HTW Berlin',
                description: 'Bachelor of Science',
                role: 'Computer Science in Culture, International Media Informatics',
                details: 'Programming, Web development, Algorithms & Datastructures, HCI, UX/UI, NUI, Computer Graphics, image processing, Media technology',
                date: '2022 - 2025'
            },
            {
                title: 'KASK & Conservatorium',
                description: 'Bachelor of Visual Arts',
                role: 'major: Textile, minor: Graphic Design, Scenography',
                details: 'art history, art philosophy, textile history, textile techniques, textile preservation, printmaking, scenography, graphic design',
                date: '2018 - 2021'
            }
        ];
        
        this.volunteering = [
            {
                title: 'Transmediale',
                description: 'art & technology festival',
                role: 'art mediation, stage support',
                details: 'reknown media arts and technology festival at HKW Berlin, Silent Green Kulturquartier',
                date: 'January 2024 - February 2026'
            },
            {
                title: 'Tada Brussels',
                description: 'design education workshops for children',
                role: 'workshop series on textile design',
                details: 'Brussels',
                date: 'June 2021 - August 2021'
            },
            {
                title: 'OS Studio Brussels',
                description: 'modular design studio',
                role: 'workshop and play-session facilitation',
                details: 'Design Museum Gent, SMAK Gent, OS Studio Brussels',
                date: 'June 2020 - August 2020'
            }
        ];
        
        this.projects = {
            work: [
                { 
                    title: 'Cafe Tiergarten', 
                    description: 'Webdesign and Implementation for Cafe Tiergarten', 
                    date: '2025',
                    link: 'https:cafetiergarten.berlin',
                    tools: 'HTML, CSS, JavaScript, UX/UI',
                    images: imageLibrary.project1,
                    descriptionText: 'Web experience for Café Tiergarten, which reopenend in iconic Hansaviertel created with Figma, HTML, CSS, JS, Kirby, Shopify → <a href="https://cafetiergarten.com" target="_blank">visit site</a>',
                },
                 { 
                    title: 'Sep Ruf Website', 
                    description: 'Redesign of architect Sep Ruf\'s website',
                    date: '2025',
                    tools: 'UX/UI, Figma, Prototyping',
                    images: imageLibrary.project3,
                    descriptionText: 'Redesign of Website of 20th century architect Sep Ruf.'
                },
                { 
                    title: 'LIUs Noodlehouse', 
                    description: 'Redesign of the web experience for LIUs Noodlehouse, Berlin', 
                    date: '2024',
                    link: 'https://figma.com/LIUsNoodlehouse',
                    tools: 'UX/UI, Figma, Prototyping',
                    images: imageLibrary.project3,
                    descriptionText: 'Redesign of the LIUs Noodlehouse touchpoints with a focus on joyful ordering flows.'
                },
                { 
                    title: 'Haircare Branding and Webexperience', 
                    description: 'Design, UX/UI and Development for an e-commerce haircare brand', 
                    date: '2024',
                    tools: 'React, Node.js, MongoDB',
                    images: imageLibrary.project9,
                    descriptionText: 'Design, UX/UI and Development for an e-commerce haircare brand, including branding, product design, web experience and marketing materials.'
                },
                { 
                    title: 'Fast Foodie',
                    description: 'Foodsaving Mobile Application for food waste reduction', 
                    date: '2023',
                    link: 'https://figma.com/fitness-app',
                    tools: 'Figma, Prototyping',
                    images: imageLibrary.project4,
                    descriptionText: 'Design, UX/UI and Development for an e-commerce haircare brand, including branding, product design, web experience and marketing materials.'
                },
                { 
                    title: 'Graphic Design', 
                    description: 'Several Graphic Design Projects including Poster and Social Media Design', 
                    date: '2023-2025',
                    tools: 'Adobe Illustrator,Figma',
                    images: imageLibrary.project10,
                    descriptionText: 'Several Graphic Design Projects including Poster and Social Media Design for various clients.'
                },
                { 
                    title: 'Personal Computer', 
                    description: 'Illustration Series on PC', 
                    date: '2025',
                    link: 'https://behance.net/brand-project',
                    tools: 'Illustrator, InDesign',
                    images: imageLibrary.project5,
                    descriptionText: 'Illustration Series exploring themes of technology and identity.'
                },
                {   
                    title: 'Textile Collection', 
                    description: 'Hand-woven textile series exploring sustainability', 
                    date: '2021',
                    link: 'https://exhibition.com/textiles',
                    tools: 'Hand weaving, Natural dyes',
                    images: imageLibrary.project7
                },
                { 
                    title: 'Ceramic Installation', 
                    description: 'Large-scale ceramic sculpture for public space', 
                    date: '2021',
                    link: 'https://gallery.com/ceramics',
                    tools: 'Clay, Glazing, Kiln firing',
                    images: imageLibrary.project8
                },
                { 
                    title: 'Print Series', 
                    description: 'Limited edition screen prints on paper', 
                    date: '2020',
                    link: 'https://printshop.com/series',
                    tools: 'Screen printing, Typography',
                    images: imageLibrary.project5
                },
                { 
                    title: 'Stage Design', 
                    description: 'Set design for contemporary dance performance', 
                    date: '2020',
                    link: 'https://theater.com/stage-design',
                    tools: 'Scenography, Mixed media',
                    images: imageLibrary.project4
                },
                { 
                    title: 'Book Design', 
                    description: 'Editorial design for poetry collection', 
                    date: '2019',
                    link: 'https://publisher.com/poetry-book',
                    tools: 'InDesign, Typography, Binding',
                    images: imageLibrary.project3
                },
                { 
                    title: 'Exhibition Design', 
                    description: 'Curatorial and spatial design for group exhibition', 
                    date: '2019',
                    link: 'https://museum.com/exhibition',
                    tools: 'Spatial design, Curation',
                    images: imageLibrary.project1
                }
            ]
        };

        this.workListColumns = [
            {
                title: 'Digital Design',
                color: '#A60808',
                items: [
                    {
                        title: 'Cafe Tiergarten',
                        description: 'Responsive web experience for a cultural cafe in iconi Hansaviertel.',
                        role: 'Lead Designer & Front-end Developer',
                        details: 'HTML, CSS, JavaScript, Kirby, Shopify',
                        date: '2025'
                    },
                    {
                        title: 'LIUs Noodlehouse',
                        description: 'Order flows and site redesign for a Berlin restaurant.',
                        role: 'Product Designer',
                        details: 'UX/UI, Prototyping, Webflow hand-off',
                        date: '2024'
                    },
                    {
                        title: 'Mobile Training App',
                        description: 'Motion studies and UI library for a wellness product.',
                        role: 'Lead UI/UX Designer',
                        details: 'Figma, Lottie, design systems',
                        date: '2023'
                    }
                ]
            },
            {
                title: 'Creative Coding',
                color: '#A60808',
                items: [
                    {
                        title: 'Data Visualization',
                        description: 'Interactive dashboard translating climate data into responsive stories.',
                        role: 'Creative Technologist',
                        details: 'D3.js, Python, API integrations',
                        date: '2023'
                    },
                    {
                        title: 'Chromestesia',
                        description: 'Audio-reactive experiments that map sound to color and form.',
                        role: 'Creative Coder',
                        details: 'p5.js, Web Audio API, generative design',
                        date: 'ongoing'
                    }
                ]
            },
            {
                title: 'Graphic Design',
                color: '#A60808',
                items: [
                    {
                        title: 'Brand Identity',
                        description: 'Visual system and editorial assets for an early-stage startup.',
                        role: 'Art Director',
                        details: 'Illustrator, InDesign, motion templates',
                        date: '2022'
                    },
                    {
                        title: 'Book Design',
                        description: 'Editorial design for a poetry collection and exhibition reader.',
                        role: 'Graphic Designer',
                        details: 'Typography, layout, print production',
                        date: '2019'
                    }
                ]
            },
            {
                title: 'Textile Design',
                color: '#A60808',
                items: [
                    {
                        title: 'Textile Collection',
                        description: 'Hand-woven series exploring soft sensors and sustainable dyes.',
                        role: 'Textile Designer',
                        details: 'Hand weaving, natural dyes, e-textiles',
                        date: '2021'
                    },
                    {
                        title: 'Stage & Costume Experiments',
                        description: 'Textile-driven scenography sketches for contemporary dance.',
                        role: 'Scenographer',
                        details: 'Pattern design, modular costumes, set design',
                        date: '2020'
                    }
                ]
            },
            {
                title: 'Research',
                color: '#A60808',
                items: [
                    {
                        title: 'Digital Culture Essays',
                        description: 'Writing on digital cultural heritage, accessibility, and creative tech.',
                        role: 'Researcher & Author',
                        details: 'Case studies, talks, publication drafts',
                        date: '2025'
                    },
                    {
                        title: 'Process Documentation',
                        description: 'Reflective notes capturing UX research and prototyping lessons.',
                        role: 'Writer',
                        details: 'Workshop summaries, internal knowledge base',
                        date: 'ongoing'
                    }
                ]
            },
        ];
        
        this.init();
    }

    init() {
        this.overlayWrapper = document.getElementById('overlay-wrapper');
        this.closeButton = document.getElementById('close-overlay');
        this.setupEventListeners();
        this.generateDots();
        this.checkUrlHash();
    }

    checkUrlHash() {
        const hash = window.location.hash.substring(1);
        if (hash && (hash === 'info' || hash === 'work')) {
            this.switchSection(hash);
        }
    }

    setupEventListeners() {
        // Home button
        document.getElementById('home-btn').addEventListener('click', () => {
            this.switchSection('work');
        });

        // Menu navigation
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.switchSection(e.target.dataset.section);
            });
        });

        // View toggles
        document.getElementById('dots-toggle').addEventListener('click', () => {
            if (this.isListView) {
                this.toggleView();
            }
        });

        document.getElementById('list-toggle').addEventListener('click', () => {
            if (!this.isListView) {
                this.closeOverlay();
                this.toggleView();
            }
        });

        const overlayWrapper = this.overlayWrapper;
        const closeButton = this.closeButton;

        // Overlay arrows
        document.getElementById('overlay-prev').addEventListener('click', (e) => {
            e.stopPropagation();
            this.scrollGallery('left');
        });

        document.getElementById('overlay-next').addEventListener('click', (e) => {
            e.stopPropagation();
            this.scrollGallery('right');
        });

        // Close overlay button
        closeButton.addEventListener('click', () => this.closeOverlay());

        // Imprint functionality
        document.getElementById('imprint-btn').addEventListener('click', () => {
            document.getElementById('imprint-overlay').classList.toggle('active');
        });

        document.getElementById('close-imprint').addEventListener('click', () => {
            document.getElementById('imprint-overlay').classList.remove('active');
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (overlayWrapper.classList.contains('active')) {
                if (e.key === 'ArrowLeft') this.scrollGallery('left');
                if (e.key === 'ArrowRight') this.scrollGallery('right');
                if (e.key === 'Escape') this.closeOverlay();
            }
        });

        // Window resize
        window.addEventListener('resize', () => {
            if (!this.isListView) {
                this.generateDots();
            }
        });

        // Close overlays when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.imprint-overlay') && !e.target.closest('.imprint-btn')) {
                document.getElementById('imprint-overlay').classList.remove('active');
            }

            if (overlayWrapper.classList.contains('active') && !e.target.closest('#image-overlay')) {
                this.closeOverlay();
            }
        });
    }

    toggleView() {
        this.isListView = !this.isListView;
        const listView = document.getElementById('list-view');
        const dotsToggle = document.getElementById('dots-toggle');
        const listToggle = document.getElementById('list-toggle');
        
        if (this.isListView) {
            this.generateListView();
            listView.classList.add('active');
            dotsToggle.classList.remove('active');
            listToggle.classList.add('active');
        } else {
            listView.classList.remove('active');
            dotsToggle.classList.add('active');
            listToggle.classList.remove('active');
            this.generateDots();
        }
    }

    generateListView() {
        const listContent = document.getElementById('list-content');
        listContent.innerHTML = '';

        if (this.currentSection === 'info') {
            // Create three-column layout for info section
            const infoContainer = document.createElement('div');
            infoContainer.className = 'info-list-container';
            
            // Work Experience Column
            const workSection = document.createElement('div');
            workSection.className = 'info-section';
            const workHeader = document.createElement('div');
            workHeader.className = 'info-section-header';
            workHeader.textContent = 'work experience';
            workSection.appendChild(workHeader);

            this.workExperience.forEach(item => {
                const listItem = this.createInfoListItem(item, '#D5D09F');
                workSection.appendChild(listItem);
            });

            // Education Column
            const eduSection = document.createElement('div');
            eduSection.className = 'info-section';
            const eduHeader = document.createElement('div');
            eduHeader.className = 'info-section-header';
            eduHeader.textContent = 'education';
            eduSection.appendChild(eduHeader);

            this.education.forEach(item => {
                const listItem = this.createInfoListItem(item, '#D5D09F');
                eduSection.appendChild(listItem);
            });

            // Volunteering Column
            const volSection = document.createElement('div');
            volSection.className = 'info-section';
            const volHeader = document.createElement('div');
            volHeader.className = 'info-section-header';
            volHeader.textContent = 'volunteering';
            volSection.appendChild(volHeader);

            this.volunteering.forEach(item => {
                const listItem = this.createInfoListItem(item, '#D5D09F');
                volSection.appendChild(listItem);
            });

            infoContainer.appendChild(workSection);
            infoContainer.appendChild(eduSection);
            infoContainer.appendChild(volSection);
            listContent.appendChild(infoContainer);

            return;
        }

        if (this.currentSection === 'work') {
            const workContainer = document.createElement('div');
            workContainer.className = 'info-list-container';

            this.workListColumns.forEach(column => {
                const columnSection = document.createElement('div');
                columnSection.className = 'info-section';

                const columnHeader = document.createElement('div');
                columnHeader.className = 'info-section-header';
                columnHeader.textContent = column.title;
                columnSection.appendChild(columnHeader);

                column.items.forEach(item => {
                    const listItem = this.createInfoListItem(item, column.color || '#D4E3FF');
                    columnSection.appendChild(listItem);
                });

                workContainer.appendChild(columnSection);
            });

            listContent.appendChild(workContainer);
            return;
        }

        const sectionColors = {
            work: '#A60808',
            info: '#D5D09F'
        };
        const sectionColor = sectionColors[this.currentSection] || '#A60808';
        const projectContainer = document.createElement('div');
        projectContainer.className = 'info-list-container single-column';

        const projectSection = document.createElement('div');
        projectSection.className = 'info-section';

        const sectionHeader = document.createElement('div');
        sectionHeader.className = 'info-section-header';
        sectionHeader.textContent = `${this.currentSection} projects`;
        projectSection.appendChild(sectionHeader);

        this.projects[this.currentSection].forEach((project, index) => {
            const listItem = this.createProjectListItem(project, sectionColor, index);
            projectSection.appendChild(listItem);
        });

        projectContainer.appendChild(projectSection);
        listContent.appendChild(projectContainer);
    }

    createInfoListItem(item, color) {
        const listItem = document.createElement('div');
        listItem.className = 'info-list-item';

        const dot = document.createElement('div');
        dot.className = 'info-item-dot';
        dot.style.backgroundColor = color;

        const content = document.createElement('div');
        content.className = 'info-item-content';

        if (item.title) {
            const title = document.createElement('h3');
            title.textContent = item.title;
            content.appendChild(title);
        }

        ['description', 'role', 'details', 'date'].forEach(key => {
            if (item[key]) {
                const paragraph = document.createElement('p');
                paragraph.textContent = item[key];
                content.appendChild(paragraph);
            }
        });

        listItem.appendChild(dot);
        listItem.appendChild(content);
        
        return listItem;
    }

    createProjectListItem(project, color, index) {
        const listItem = document.createElement('div');
        listItem.className = 'info-list-item project-info-item';
        
        listItem.addEventListener('click', () => {
            this.currentProjectIndex = index;
            this.currentImageIndex = 0;
            this.showImageOverlay();
        });

        listItem.innerHTML = `
            <div class="info-item-dot" style="background-color: ${color}"></div>
            <div class="info-item-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p>${project.date}</p>
                <p><span class="project-item-link">${project.link}</span></p>
                <p>${project.tools}</p>
            </div>
        `;

        return listItem;
    }

    switchSection(section) {
        // Update active menu item
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`).classList.add('active');

        this.currentSection = section;
        
        if (this.isListView) {
            this.generateListView();
        } else {
            this.generateDots();
        }
        
        // Update URL hash
        window.location.hash = section;
    }

    generateDots() {
        const container = document.getElementById('dots-container');
        container.innerHTML = '';
        this.dots = [];

        const colors = {
            work: '#A60808',
            info: '#D5D09F'
        };

        const dotCount = 16;
        const containerHeight = container.offsetHeight;
        
        for (let i = 0; i < dotCount; i++) {
            const dot = document.createElement('div');
            dot.className = 'dot';
            dot.style.backgroundColor = colors[this.currentSection];
            
            // Better spacing distribution
            const x = Math.random() * (window.innerWidth - 200) + 100;
            const y = (i * (containerHeight / dotCount)) + Math.random() * 200 + 100;
            
            dot.style.left = `${x}px`;
            dot.style.top = `${y}px`;
            const sizeRange = this.currentSection === 'work'
                ? { min: 90, max: 160 }
                : { min: 60, max: 110 };
            const dotSize = Math.random() * (sizeRange.max - sizeRange.min) + sizeRange.min;
            dot.style.width = `${dotSize}px`;
            dot.style.height = `${dotSize}px`;
            dot.style.animationDelay = `${i * 0.1}s`;

            // Add event listeners based on section
            if (this.currentSection === 'info') {
                this.setupInfoDot(dot, i);
            } else {
                this.setupMediaDot(dot, i);
            }

            container.appendChild(dot);
            this.dots.push(dot);
        }
    }

    setupInfoDot(dot, index) {
        const allInfo = [...this.workExperience, ...this.education, ...this.volunteering];
        const workItem = allInfo[index % allInfo.length];
        
        const showTooltip = (e) => {
            this.showInfoTooltip(e, workItem);
        };

        dot.addEventListener('mouseenter', showTooltip);
        dot.addEventListener('mouseleave', () => {
            this.hideInfoTooltip();
        });

        dot.addEventListener('click', (e) => {
            showTooltip(e);
        });
    }

    setupMediaDot(dot, index) {
        dot.addEventListener('mouseenter', () => {
            this.currentProjectIndex = index % this.projects[this.currentSection].length;
            this.currentImageIndex = 0;
            this.showImageOverlay();
        });
    }

    showInfoTooltip(event, workItem) {
        const tooltip = document.getElementById('info-tooltip');
        const content = tooltip.querySelector('.info-content');
        
        content.innerHTML = `
            <div class="info-item">
                <div class="info-title">${workItem.title}</div>
                <div class="info-description">${workItem.description}</div>
                <div class="info-date">${workItem.date}</div>
            </div>
        `;

        tooltip.style.left = `${event.pageX + 20}px`;
        tooltip.style.top = `${event.pageY - 20}px`;
        tooltip.classList.add('active');
    }

    hideInfoTooltip() {
        document.getElementById('info-tooltip').classList.remove('active');
    }

    showImageOverlay() {
        this.renderOverlayImages();
        this.overlayWrapper.classList.add('active');
        this.closeButton.classList.add('active');
    }

    closeOverlay() {
        this.overlayWrapper.classList.remove('active');
        this.closeButton.classList.remove('active');
    }

    renderOverlayImages() {
        const scrollContainer = document.getElementById('image-scroll');
        const counter = document.getElementById('image-counter');
        const description = document.getElementById('overlay-description');
        scrollContainer.innerHTML = '';
        this.currentImageIndex = 0;

        const currentProject = this.currentSection === 'info' ? null : this.projects[this.currentSection][this.currentProjectIndex];
        const isInfoSection = this.currentSection === 'info';
        const projectImages = currentProject ? this.getProjectImages(currentProject) : [];
        const imageSources = isInfoSection
            ? this.buildPlaceholderSet('Info')
            : (projectImages.length ? projectImages : this.buildPlaceholderSet(currentProject?.title || 'Work'));
        const totalImages = imageSources.length || this.totalImages;

        this.currentImageSet = imageSources;
        this.currentProjectTitle = currentProject?.title || (isInfoSection ? 'Info' : 'Work');
        this.currentImageIndex = 0;

        const mainImage = document.createElement('img');
        mainImage.className = 'overlay-main-image';
        scrollContainer.appendChild(mainImage);

        counter.textContent = `1/${totalImages}`;
        if (currentProject) {
            description.innerHTML = currentProject.descriptionText || '';
        } else {
            description.innerHTML = '';
        }
        scrollContainer.scrollLeft = 0;

        this.updateOverlayImage();
    }

    getProjectImages(project) {
        if (project && Array.isArray(project.images) && project.images.length) {
            return project.images;
        }
        const label = project?.title || 'Work';
        return this.buildPlaceholderSet(label);
    }

    buildPlaceholderSet(label) {
        return Array.from({ length: this.totalImages }, (_, index) => this.buildPlaceholderUrl(`${label} ${index + 1}`));
    }

    buildPlaceholderUrl(label) {
        return `https://via.placeholder.com/1200x800?text=${encodeURIComponent(label)}`;
    }

    updateOverlayImage() {
        const scrollContainer = document.getElementById('image-scroll');
        const imageEl = scrollContainer.querySelector('.overlay-main-image');
        if (!imageEl || !this.currentImageSet.length) return;

        const currentSrc = this.currentImageSet[this.currentImageIndex];
        const label = this.currentProjectTitle || 'Work';
        imageEl.src = currentSrc;
        imageEl.alt = `${label} image ${this.currentImageIndex + 1}`;

        if (!currentSrc.includes('via.placeholder.com')) {
            imageEl.onerror = () => {
                imageEl.onerror = null;
                imageEl.src = this.buildPlaceholderUrl(`${label} ${this.currentImageIndex + 1}`);
            };
        } else {
            imageEl.onerror = null;
        }

        const counter = document.getElementById('image-counter');
        counter.textContent = `${this.currentImageIndex + 1}/${this.currentImageSet.length || this.totalImages}`;
    }

    scrollGallery(direction) {
        const scrollContainer = document.getElementById('image-scroll');
        if (!scrollContainer) return;

        if (!this.currentImageSet.length) return;

        const targetIndex = Math.min(
            Math.max(this.currentImageIndex + (direction === 'left' ? -1 : 1), 0),
            this.currentImageSet.length - 1
        );

        if (targetIndex === this.currentImageIndex) return;

        this.currentImageIndex = targetIndex;
        this.updateOverlayImage();
    }
}

// Initialize the portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Portfolio();
});
