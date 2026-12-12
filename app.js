tailwind.config = {
      theme: {
        extend: {
          colors: {
            canvas: '#F1F7F5',
            green: '#17685D',
            mint: '#28A68F',
            ink: '#16302D'
          }
        }
      }
    };

const { createApp, ref, computed } = Vue;
    createApp({
      setup() {
        const currentPage = ref('home');
        const menuOpen = ref(false);
        const toast = ref('');
        const pages = [
          { number:'01', id:'home', name:'Home' },
          { number:'02', id:'services', name:'Marketplace' },
          { number:'03', id:'details', name:'Service Details' },
          { number:'04', id:'request', name:'Request Service' },
          { number:'05', id:'offer', name:'Offer Service' },
          { number:'06', id:'team', name:'Project Team' },
          { number:'07', id:'showcase', name:'Showcase' },
          { number:'08', id:'about', name:'About BATU' },
          { number:'09', id:'guidelines', name:'Guidelines & FAQ' },
          { number:'10', id:'auth', name:'Student Login' }
        ];

        const stats = [
          { value:'148+', label:'Active Student Services' },
          { value:'98%', label:'Campus Delivery Rate' },
          { value:'64', label:'Verified BATU Creators' },
          { value:'15m', label:'Average Response' }
        ];

        const services = ref([
          { id:101, title:'Full-Stack Web App & Firebase Integration', category:'Web & Software', provider:'Mazen', department:'IT • Level 2', price:450, delivery:'3 Days', shortDesc:'Responsive websites using HTML, CSS, JavaScript and Vue 3.', fullDesc:'Complete responsive website architecture with clean code, form validation and deployment guidance.', tags:['Vue 3','Firebase','Tailwind','REST API'] },
          { id:102, title:'ESP32 & Arduino Embedded Prototyping', category:'IoT & Embedded', provider:'Mohamed', department:'IT & Embedded • Level 2', price:380, delivery:'2 Days', shortDesc:'Sensor integration and embedded firmware for lab projects.', fullDesc:'Embedded firmware development using C/C++ for ESP32 and Arduino with testing and wiring guidance.', tags:['ESP32','C++','MQTT','Proteus'] },
          { id:103, title:'UI/UX Design Systems & Pitch Decks', category:'UI/UX & Graphic', provider:'Karma', department:'IT • Level 2', price:300, delivery:'2 Days', shortDesc:'Wireframes, prototypes and technical presentation decks.', fullDesc:'Editorial-grade interfaces designed with reusable components and responsive mobile frames.', tags:['Figma','Design System','Prototype'] },
          { id:104, title:'SolidWorks 3D Enclosure Modeling', category:'3D CAD & Printing', provider:'Razan', department:'Mechatronics • Level 3', price:260, delivery:'2 Days', shortDesc:'3D CAD enclosures for sensors and robotic projects.', fullDesc:'Parametric CAD modeling and export to STL or STEP formats ready for printing.', tags:['SolidWorks','STL','3D Printing'] },
          { id:105, title:'C++ Data Structures Tutoring', category:'Academic Tutoring', provider:'Mahmoud', department:'IT • Level 2', price:180, delivery:'1 Day', shortDesc:'Clear explanation of C++ concepts and problem solving.', fullDesc:'Personal tutoring for data structures, functions, pointers and operating systems preparation.', tags:['C++','Algorithms','OS'] }
        ]);

        const team = [
          { name:'Mazen', initials:'MZ' },
          { name:'Mohamed', initials:'MH' },
          { name:'Karma', initials:'KA' },
          { name:'Razan', initials:'RZ' },
          { name:'Mahmoud', initials:'MA' }
        ];

        const projects = [
          { domain:'IoT & Smart Campus', title:'BATU Smart Lab Monitor', summary:'ESP32 attendance and energy-monitoring project.', author:'Mohamed & Mazen' },
          { domain:'Web Architecture', title:'Student Services Exchange', summary:'Campus marketplace built with Vue 3 and Tailwind.', author:'IT Level 2 Team' },
          { domain:'Robotics & CAD', title:'3D-Printed LiDAR Rover', summary:'Modular rover chassis designed in SolidWorks.', author:'Razan' },
          { domain:'UI/UX Design', title:'BATU Academic Portal', summary:'Accessible student portal design system.', author:'Karma' }
        ];

        const faqs = [
          { question:'Who can use BATU Exchange?', answer:'Any currently enrolled BATU student can browse or offer services.' },
          { question:'How does academic integrity work?', answer:'Tutoring and development services must support learning, not replace student work.' },
          { question:'Where do payments happen?', answer:'Students coordinate handoff and payment directly on campus.' },
          { question:'Is Firebase really connected?', answer:'This educational prototype has a Firebase-style interface but does not store data externally.' }
        ];

        const searchQuery = ref('');
        const category = ref('All');
        const filteredServices = computed(() => {
          const query = searchQuery.value.toLowerCase();
          return services.value.filter(service =>
            (category.value==='All'||service.category===category.value) &&
            (service.title.toLowerCase().includes(query) || service.provider.toLowerCase().includes(query))
          );
        });

        const selectedService = ref(services.value[0]);
        const requestForm = ref({ name:'', id:'', email:'', service:'', notes:'' });
        const requestErrors = ref({});
        const submitting = ref(false);
        const offerForm = ref({ title:'', provider:'', category:'Web & Software', price:250, delivery:'2 Days', description:'' });
        const openFaq = ref(0);
        const authForm = ref({ email:'', password:'' });
        const loggedIn = ref(null);

        const showToast = message => {
          toast.value = message;
          setTimeout(() => toast.value='', 3000);
        };

        const navigate = page => {
          currentPage.value = page;
          menuOpen.value = false;
          window.scrollTo({ top:0, behavior:'smooth' });
        };

        const openDetails = service => {
          selectedService.value = service;
          navigate('details');
        };

        const startRequest = service => {
          requestForm.value.service = service.title;
          navigate('request');
        };

        const submitRequest = () => {
          const errors = {};
          if (requestForm.value.name.trim().length < 3) errors.name='Enter at least 3 characters.';
          if (!/^\d{6,10}$/.test(requestForm.value.id)) errors.id='Enter a valid 6–10 digit Student ID.';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(requestForm.value.email)) errors.email='Enter a valid email.';
          if (!requestForm.value.service) errors.service='Choose a service.';
          if (requestForm.value.notes.trim().length < 10) errors.notes='Write at least 10 characters.';
          requestErrors.value = errors;
          if (Object.keys(errors).length) return showToast('Please fix the highlighted fields.');

          submitting.value = true;
          setTimeout(() => {
            const ticket = 'BATU-' + Math.floor(1000 + Math.random()*9000);
            submitting.value = false;
            requestForm.value = { name:'', id:'', email:'', service:'', notes:'' };
            showToast('Request submitted: ' + ticket);
          }, 650);
        };

        const publishService = () => {
          const initials = offerForm.value.provider.trim().split(' ').map(word=>word[0]).join('').slice(0,2).toUpperCase();
          services.value.unshift({
            id:106 + services.value.length,
            title:offerForm.value.title,
            provider:offerForm.value.provider,
            category:offerForm.value.category,
            department:'BATU Student',
            price:offerForm.value.price||250,
            delivery:offerForm.value.delivery||'2 Days',
            shortDesc:offerForm.value.description,
            fullDesc:offerForm.value.description,
            tags:['Campus Student',offerForm.value.category],
            initials
          });
          offerForm.value = { title:'', provider:'', category:'Web & Software', price:250, delivery:'2 Days', description:'' };
          showToast('Service published successfully.');
          navigate('services');
        };

        const login = () => {
          loggedIn.value = { email:authForm.value.email };
          showToast('Login successful.');
          authForm.value = { email:'', password:'' };
        };

        const logout = () => {
          loggedIn.value = null;
          showToast('Logged out.');
        };

        return {
          currentPage, menuOpen, toast, pages, stats, services, team, projects, faqs,
          searchQuery, category, filteredServices, selectedService, requestForm,
          requestErrors, submitting, offerForm, openFaq, authForm, loggedIn,
          navigate, openDetails, startRequest, submitRequest, publishService, login, logout
        };
      }
    }).mount('#app');
