// ===== EXERCISE DATABASE =====
const exercises = [
    // ===== STRENGTHENING =====
    { id: "S_01", name: "Plank", desc: "Postavite se u poziciju za sklek na podlakticama. Laktovi neka budu točno ispod ramena. Stisnite trbušne mišiće, gluteuse i bedra, te tijelom formirajte ravnu liniju od glave do peta. Ne propuštajte kukove prema dolje niti ih podižite previsoko.", type: "STRENGTH", region: "LUMBAR", duration: 30, video: "https://www.youtube.com/watch?v=ASdvN_XEl_c", hold: true, gif: "assets/docx_images/image2.jpeg" },
    { id: "S_02", name: "Side Plank s podizanjem noge", desc: "Postavite se u bočni plank na podlaktici, a zatim podignite gornju nogu prema stropu držeći je ravnom. To dodatno aktivira gluteus medius i stabilizatore zdjelice. Zadržite nekoliko sekundi pa spustite.", type: "STRENGTH", region: "LUMBAR", duration: 30, video: "https://www.youtube.com/watch?v=w4K0bGElOWI", hold: true, gif: "assets/docx_images/image3.jpeg", twoSides: true },
    { id: "S_03", name: "Plank s podizanjem noge", desc: "Iz standardne plank pozicije na podlakticama, podignite jednu nogu od poda istovremeno zadržavajući kukove ravnim i stabilnim. Nemojte rotirati zdjelicu. Držite 2-3 sekunde pa zamijenite nogu.", type: "STRENGTH", region: "LUMBAR", duration: 30, video: "https://www.youtube.com/watch?v=ASdvN_XEl_c", hold: false, gif: "assets/docx_images/image4.jpeg", twoSides: true },
    { id: "S_04", name: "Bird Dog", desc: "Na sve četiri, polako i istovremeno podignite te ispružite desnu ruku ravno naprijed i lijevu nogu ravno unatrag. Leđa moraju ostati ravna bez uvijanja donjeg dijela leđa. Zadržite sekundu pa zamijenite stranu.", type: "STRENGTH", region: "LUMBAR", duration: 40, video: "https://www.youtube.com/watch?v=k2LzbsJqWnc", hold: false, gif: "assets/docx_images/image5.jpeg", twoSides: true },
    { id: "S_05", name: "Superman / Flutter Kicks", desc: "Lezite potrbuške i naizmjenično podižite suprotnu ruku i nogu brzo ali kontrolirano, poput plivačkih pokreta. Aktivirajte donji dio leđa i gluteuse. Pogled držite prema podu.", type: "STRENGTH", region: "THORACIC", duration: 30, video: "https://www.youtube.com/watch?v=cc6DLNZTQ7M", hold: false, gif: "assets/docx_images/image6.jpeg", twoSides: true },
    { id: "S_06", name: "Side Plank", desc: "Lezite na bok i oslonite se na podlakticu, lakat ispod ramena. Stisnite trup i podignite kukove od poda tvoreći dijagonalnu ravnu liniju. Zadržite bez propadanja kukova.", type: "STRENGTH", region: "LUMBAR", duration: 30, video: "https://www.youtube.com/watch?v=w4K0bGElOWI", hold: true, gif: "assets/docx_images/image9.jpeg", twoSides: true },
    { id: "S_07", name: "Bočno podizanje noge (ležeći)", desc: "Lezite na bok s ispruženim nogama. Polako podignite gornju nogu prema stropu zadržavajući kuk stabilnim, a zatim spustite. U drugoj varijanti podignite donju nogu. Ovo jača gluteus medius i abduktore kuka.", type: "STRENGTH", region: "HIPS", duration: 45, video: "https://www.youtube.com/watch?v=jgh6sGwtTwk", hold: false, gif: "assets/docx_images/image8.jpeg", twoSides: true },
    { id: "S_08", name: "Glute Bridge na lopti", desc: "Lezite na leđa, a stopala stavite na veliku loptu. Stisnite gluteuse i podignite kukove prema stropu tvoreći ravnu liniju od ramena do stopala na lopti. Lopta dodaje nestabilnost i pojačava aktivaciju trupa.", type: "STRENGTH", region: "HIPS", duration: 45, video: "https://www.youtube.com/watch?v=M-1NNHAV0xQ", hold: false, gif: "assets/docx_images/image11.jpeg" },
    { id: "S_09", name: "Hip Curl na lopti", desc: "Iz pozicije glute bridgea na lopti, privucite loptu prema stražnjici savijajući koljena, a zatim je vratite ispružajući noge. Kukovi moraju ostati podignuti cijelo vrijeme. Ovo snažno aktivira hamstringse i gluteuse.", type: "STRENGTH", region: "HIPS", duration: 45, video: "https://www.youtube.com/watch?v=dgKSqz3it50", hold: false, gif: "assets/docx_images/image12.jpeg" },
    { id: "S_10", name: "Squat (Čučanj)", desc: "Stanite s nogama u širini ramena. Spuštajte se prema dolje kao da sjedate na stolicu, gurajući kukove unatrag. Koljena ne smiju prelaziti prste, a leđa moraju ostati ravna. Guranjem kroz pete vratite se u stojeći položaj.", type: "STRENGTH", region: "HIPS", duration: 45, video: "https://www.youtube.com/watch?v=YaXPRqUwItQ", hold: false, gif: "assets/docx_images/image14.jpeg" },
    { id: "S_11", name: "Split Squat (Iskorak)", desc: "Stanite u razmaknutom stavu, prednja noga savijena u koljenu pod 90 stupnjeva. Polako se spuštajte dok stražnje koljeno gotovo dotakne pod, a zatim se gurnite natrag gore. Trup držite uspravan tijekom cijelog pokreta.", type: "STRENGTH", region: "HIPS", duration: 45, video: "https://www.youtube.com/watch?v=2C-uNgKwPLE", hold: false, gif: "assets/docx_images/image15.jpeg", twoSides: true },
    { id: "S_12", name: "Jednonožni Rumunjski Mrtvo Dizanje", desc: "Stanite na jednoj nozi, u ruci držite uteg. Nagnite se naprijed iz kukova spuštajući uteg prema podu dok se stražnja noga podiže iza vas. Leđa drže ravna, a koljeno stojne noge blago savijeno. Vratite se u uspravni položaj.", type: "STRENGTH", region: "HIPS", duration: 45, video: "https://www.youtube.com/watch?v=_MSaFJDJHCc", hold: false, gif: "assets/docx_images/image16.jpeg", twoSides: true },

    // ===== STRENGTHENING – CERVICAL =====
    { id: "S_13", name: "Chin Tuck (Uvlačenje brade)", desc: "Sjednite ili stanite uspravno. Lagano uvucite bradu prema unutra, kao da pravite dvostruku bradu. Zadržite 5 sekundi pa opustite. Ovo jača duboke fleksore vrata i ispravlja položaj glave.", type: "STRENGTH", region: "CERVICAL", duration: 40, video: "https://www.youtube.com/watch?v=wQylqaCl8Zo", hold: true, gif: "assets/docx_images/cervical_chin_tuck.png" },
    { id: "S_14", name: "Izometrička retrakcija vrata", desc: "Stavite dlan na čelo i lagano gurajte glavu prema naprijed dok dlanom pružate otpor. Glava se ne pomiče. Držite 8 sekundi pa opustite. Ponovite sa strane i straga za kompletno jačanje.", type: "STRENGTH", region: "CERVICAL", duration: 40, video: "https://www.youtube.com/watch?v=QhFLiFMknh0", hold: true, gif: "assets/docx_images/cervical_isometric.png" },

    // ===== STRETCHING =====
    { id: "ST_01", name: "Vanjska Rotacija Ramena", desc: "Lezite na leđa ili sjednite i s elastičnom trakom ili pomoću ruku izvedite pokret vanjske rotacije ramena. Laktovi su uz tijelo, a podlaktice se otvaraju prema van. Ovo poboljšava mobilnost ramena i ispravlja zatvorena prsa.", type: "STRETCH", region: "THORACIC", duration: 60, video: "https://www.youtube.com/watch?v=EC-cGhk180k", hold: true, gif: "assets/docx_images/image17.jpeg", twoSides: true },
    { id: "ST_02", name: "Cat-Camel (Mačka-Deva)", desc: "Spustite se na dlanove i koljena. Uz udah, izvijte donji dio leđa i pogledajte gore (pozicija deve). Uz izdah, snažno zaoblite leđa poput mačke povlačeći bradu sasvim prema prsima. Ponavljajte polako i kontrolirano.", type: "STRETCH", region: "THORACIC", duration: 60, video: "https://www.youtube.com/watch?v=K9bK0BwKFjs", hold: false, gif: "assets/docx_images/image18.jpeg" },
    { id: "ST_03", name: "Hip Flexor Stretch (s rukama gore)", desc: "Kleknite na jedno koljeno u iskoraku, podignite obje ruke iznad glave. Lagano gurnite kukove naprijed i gore dok ne osjetite duboko istezanje prednje strane bedra i pregibača kuka stražnje noge.", type: "STRETCH", region: "HIPS", duration: 60, video: "https://www.youtube.com/watch?v=UGEpQ1BRx-4", hold: true, gif: "assets/docx_images/image19.jpeg", twoSides: true },
    { id: "ST_04", name: "Hip Flexor Stretch (uz zid)", desc: "Kleknite licem okrenutim od zida, stražnje stopalo oslonite na zid iza sebe. Gurnite kukove naprijed za intenzivno istezanje pregibača kuka i prednjeg dijela bedra. Držite trup uspravan.", type: "STRETCH", region: "HIPS", duration: 60, video: "https://www.youtube.com/watch?v=UGEpQ1BRx-4", hold: true, gif: "assets/docx_images/image20.jpeg", twoSides: true },
    { id: "ST_05", name: "Hamstring Stretch (sjedeći)", desc: "Sjednite na pod, jedna noga ispravljena ispred vas, druga savijena. S ravnim i dugačkim leđima polako se nagnite iz kukova prema naprijed, usmjeravajući prsa prema ispruženom koljenu. Ne zaokružujte leđa.", type: "STRETCH", region: "LUMBAR", duration: 60, video: "https://www.youtube.com/watch?v=FDwpEdxZ4H4", hold: true, gif: "assets/docx_images/image21.jpeg", twoSides: true },
    { id: "ST_06", name: "Sjedeća Spinalna Rotacija", desc: "Sjednite na pod s ispruženim nogama. Prebacite jednu nogu preko druge, stavite suprotni lakat na vanjsku stranu savijenog koljena i lagano rotirajte trup. Istežete donji dio leđa i gluteuse.", type: "STRETCH", region: "LUMBAR", duration: 60, video: "https://www.youtube.com/watch?v=5yoWLmhYaqE", hold: true, gif: "assets/docx_images/image22.jpeg", twoSides: true },
    { id: "ST_07", name: "Pigeon Pose (Poza Goluba)", desc: "Iz pozicije na sve četiri, prebacite jedno koljeno naprijed i položite potkoljenicu dijagonalno ispred sebe. Stražnja noga je ispružena. Spustite torzo prema podu za duboko istezanje gluteusa i vanjskih rotatora kuka.", type: "STRETCH", region: "HIPS", duration: 60, video: "https://www.youtube.com/watch?v=_BPRyEB6FOA", hold: true, gif: "assets/docx_images/image23.jpeg", twoSides: true },
    { id: "ST_08", name: "Figure 4 Stretch (na stolici)", desc: "Sjedite na stolici, prebacite gležanj jedne noge preko koljena druge. Lagano se nagnite naprijed s ravnim leđima dok ne osjetite istezanje u gluteusu prekrižene noge. Odlično za radne pauze.", type: "STRETCH", region: "HIPS", duration: 60, video: "https://www.youtube.com/watch?v=IU-hTKZXrHQ", hold: true, gif: "assets/docx_images/image24.jpeg", twoSides: true },
    { id: "ST_09", name: "Piriformis Stretch", desc: "Lezite na leđa. U prvoj opciji, spustite savijeno koljeno prema suprotnoj strani poda. U drugoj opciji, povucite koljeno prema suprotnom ramenu. Obje varijante istežu piriformis mišić duboko u gluteusu.", type: "STRETCH", region: "HIPS", duration: 60, video: "https://www.youtube.com/watch?v=CkWE9LrrE8s", hold: true, gif: "assets/docx_images/image25.jpeg", twoSides: true },
    { id: "ST_10", name: "Supine Twist (Ležeća rotacija)", desc: "Lezite na leđa raširenih ruku. Savijte koljena i spustite ih na jednu stranu prema podu dok su ramena pritisnuta na pod. Polako dišite i opustite se u istezanju. Ovo istezanje odlično opušta donji dio leđa.", type: "STRETCH", region: "LUMBAR", duration: 60, video: "https://www.youtube.com/watch?v=HS0K6d_V2Gk", hold: true, gif: "assets/docx_images/image27.jpeg", twoSides: true },

    // ===== STRETCHING – CERVICAL =====
    { id: "ST_11", name: "Bočno Istezanje Vrata", desc: "Iz uspravnog sjedećeg položaja, jednom rukom iznad glave nježno i polako povucite uho prema suprotnom ramenu. Zadržite 20 do 30 sekundi osjećajući blago istezanje bočne strane vrata. Ponovite na drugu stranu.", type: "STRETCH", region: "CERVICAL", duration: 60, video: "https://www.youtube.com/watch?v=yR0YB4t0bvA", hold: true, gif: "assets/docx_images/cervical_lateral_stretch.png", twoSides: true },
    { id: "ST_12", name: "Levator Scapulae Stretch", desc: "Sjednite uspravno, okrenite glavu 45 stupnjeva u stranu. Istom rukom lagano povucite glavu dijagonalno prema dolje, kao da gledate u pazuho. Istežete mišić koji podiže lopaticu i često uzrokuje bol i ukočenost vrata.", type: "STRETCH", region: "CERVICAL", duration: 60, video: "https://www.youtube.com/watch?v=SrI90pGZODc", hold: true, gif: "assets/docx_images/cervical_levator_scap.png", twoSides: true },
    { id: "ST_13", name: "Gornji Trapez Stretch", desc: "Sjednite, jednu ruku stavite ispod stražnjice za fiksaciju ramena. Drugom rukom nježno nagnite glavu na suprotnu stranu. Osjetit ćete istezanje između vrata i ramena. Držite 30 sekundi svaku stranu.", type: "STRETCH", region: "CERVICAL", duration: 60, video: "https://www.youtube.com/watch?v=yR0YB4t0bvA", hold: true, gif: "assets/docx_images/cervical_upper_trap.png", twoSides: true },
    { id: "ST_14", name: "Rotacija Vratne Kralježnice", desc: "Sjednite uspravno. Polako okrenite glavu u jednu stranu pokušavajući bradu dovesti iznad ramena. Zadržite 5 sekundi pa lagano okrenite na drugu stranu. Proširuje opseg pokreta vratne kralježnice.", type: "STRETCH", region: "CERVICAL", duration: 60, video: "https://www.youtube.com/watch?v=wQylqaCl8Zo", hold: false, gif: "assets/docx_images/cervical_rotation.png" },

    // ===== FOAM ROLLING =====
    { id: "FR_01", name: "Foam Rolling – Gluteusi", desc: "Sjednite tijelom na roller ili tvrdu loptu i prekrižite gležanj preko suprotnog koljena. Blago nagnite torzo pa polako i fokusirano rolajte područje tražeći osjetljive i nakupljene točke napetosti u gluteusu.", type: "FOAM", region: "HIPS", duration: 60, video: "https://www.youtube.com/watch?v=4mz1FBwIkbo", hold: false, gif: "assets/docx_images/image26.jpeg", twoSides: true },
    { id: "FR_02", name: "Foam Rolling – Hamstrings", desc: "Roller je ispod vaše stražnje strane jedne natkoljenice. Odupirući se na dlanove iza leđa, polako rolajte od dna stražnjice prema koljenu. Zaustavite se na bolnim točkama i pritisnite 10-15 sekundi.", type: "FOAM", region: "HIPS", duration: 60, video: "https://www.youtube.com/watch?v=pjX-dYobMAs", hold: false, gif: "assets/docx_images/image28.jpeg", twoSides: true },
    { id: "FR_03", name: "Foam Rolling – Kvadricepsi", desc: "Lezite potrbuške i postavite roller ispod prednje strane bedra. Oslanjajući se na podlaktice, polako rolajte od kuka prema koljenu. Ovo opušta skraćene pregibače kuka i prednju stranu bedra.", type: "FOAM", region: "HIPS", duration: 60, video: "https://www.youtube.com/watch?v=AYjmSPW6Dsg", hold: false, gif: "assets/docx_images/image29.jpeg", twoSides: true },
    { id: "FR_04", name: "Foam Rolling – Leđa", desc: "Lezite leđima na roller, koljena savijte. Postavite roller u područje lopatica pa uz podignute kukove pažljivo njime polako rolajte tu regiju, stišćući mišiće na najviše ukočenim mjestima.", type: "FOAM", region: "THORACIC", duration: 60, video: "https://www.youtube.com/watch?v=SxQkVlI8G8E", hold: false, gif: "assets/docx_images/image30.jpeg" },
    { id: "FR_05", name: "Foam Rolling – Aduktori i Leđa", desc: "Za aduktore, lezite potrbuške i stavite roller bočno ispod unutarnje strane bedra pa rolajte. Za leđa, lezite na roller i rolajte srednji dio leđa. Ovo pomaže s kompletnim opuštanjem mišića.", type: "FOAM", region: "THORACIC", duration: 60, video: "https://www.youtube.com/watch?v=SxQkVlI8G8E", hold: false, gif: "assets/docx_images/image31.jpeg" }
];

// ===== STATE =====
let selectedTime = 15;
let currentRoutine = [];
let currentExIndex = 0;
let timeLeft = 0;
let totalTimeLeft = 0;
let timerInterval = null;
let isPaused = false;
let isPrep = false;
let isMuted = false;
let currentPrepTime = 10;
let selectedRegions = ['LUMBAR', 'HIPS', 'THORACIC'];

// ===== DOM ELEMENTS =====
const views = document.querySelectorAll('.view');
const timeBtns = document.querySelectorAll('.time-btn');
const startBtn = document.getElementById('startBtn');
const viewProgressLink = document.getElementById('viewProgressLink');
const backHomeBtn = document.getElementById('backHomeBtn');
const backFromProgressBtn = document.getElementById('backFromProgressBtn');

const wProgress = document.getElementById('workoutProgress');
const muteBtn = document.getElementById('muteBtn');
const wRegion = document.getElementById('workoutRegion');
const timerText = document.getElementById('timerText');
const totalTimerText = document.getElementById('totalTimerText');
const prepLabel = document.getElementById('prepLabel');
const exerciseGif = document.getElementById('exerciseGif');
const exName = document.getElementById('exerciseName');
const exDesc = document.getElementById('exerciseDesc');
const videoLink = document.getElementById('videoLink');
const prevBtn = document.getElementById('prevBtn');
const pauseBtn = document.getElementById('pauseBtn');
const nextBtn = document.getElementById('nextBtn');
const circle = document.querySelector('.progress-ring__circle');

// ===== CIRCLE SVG SETUP =====
const radius = circle.r.baseVal.value;
const circumference = radius * 2 * Math.PI;
circle.style.strokeDasharray = `${circumference} ${circumference}`;
circle.style.strokeDashoffset = circumference;

function setProgress(percent) {
    const offset = circumference - percent / 100 * circumference;
    circle.style.strokeDashoffset = offset;
}

// ===== NAVIGATION =====
function showView(viewId) {
    views.forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
}

// ===== REGION FILTER =====
document.querySelectorAll('.chip').forEach(chip => {
    const cb = chip.querySelector('input[type="checkbox"]');
    chip.addEventListener('click', (e) => {
        e.preventDefault();
        cb.checked = !cb.checked;
        chip.classList.toggle('active', cb.checked);
        updateSelectedRegions();
    });
});

function updateSelectedRegions() {
    selectedRegions = [];
    document.querySelectorAll('.chip input[type="checkbox"]:checked').forEach(cb => {
        selectedRegions.push(cb.value);
    });
}

// ===== MUTE TOGGLE =====
if (muteBtn) {
    muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        muteBtn.textContent = isMuted ? '🔇' : '🔊';
        if (isMuted) window.speechSynthesis.cancel();
    });
}

// ===== VOICE ASSISTANT =====
function speak(text) {
    if (!window.speechSynthesis || isMuted) return;
    window.speechSynthesis.cancel();

    const trySpeak = () => {
        let voices = window.speechSynthesis.getVoices();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'hr-HR';
        utterance.rate = 0.95;
        let hrVoice = voices.find(v => v.lang.includes('hr') || v.lang.includes('HR'));
        if (hrVoice) utterance.voice = hrVoice;
        window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length === 0) {
        window.speechSynthesis.addEventListener('voiceschanged', trySpeak, { once: true });
    } else {
        trySpeak();
    }
}

// ===== SOUND EFFECTS =====
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playBeep(freq = 880, duration = 0.12) {
    if (isMuted) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.value = freq;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + duration);
}

function playFinishSound() {
    if (isMuted) return;
    [0, 0.15, 0.3].forEach((delay, i) => {
        setTimeout(() => playBeep([660, 880, 1100][i], 0.2), delay * 1000);
    });
}

// ===== TIME BUTTONS =====
timeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        timeBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        selectedTime = parseInt(e.target.getAttribute('data-time'));
    });
});

// ===== START WORKOUT =====
startBtn.addEventListener('click', () => {
    if (selectedRegions.length === 0) {
        alert('Odaberite barem jedno ciljano područje!');
        return;
    }
    // Resume AudioContext (Chrome requires user gesture)
    if (audioCtx.state === 'suspended') audioCtx.resume();
    generateRoutine(selectedTime);
    startWorkout();
    showView('workoutView');
});

viewProgressLink.addEventListener('click', (e) => {
    e.preventDefault();
    loadProgress();
    showView('progressView');
});

backFromProgressBtn.addEventListener('click', () => showView('homeView'));

// ===== CORE LOGIC =====
function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex != 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

function generateRoutine(minutes) {
    const targetSecs = minutes * 60;
    const filtered = exercises.filter(e => selectedRegions.includes(e.region));
    const strength = shuffle(filtered.filter(e => e.type === "STRENGTH"));
    const stretch = shuffle(filtered.filter(e => e.type === "STRETCH"));
    const foam = shuffle(filtered.filter(e => e.type === "FOAM"));

    currentRoutine = [];
    let curSecs = 0;

    // ~40% strengthening
    for (let ex of strength) {
        if (curSecs + ex.duration <= targetSecs * 0.4) {
            currentRoutine.push(ex);
            curSecs += ex.duration + 5;
        }
    }

    // ~40% stretching
    for (let ex of stretch) {
        if (curSecs + ex.duration <= targetSecs * 0.8) {
            currentRoutine.push(ex);
            curSecs += ex.duration + 5;
        }
    }

    // ~20% foam rolling
    for (let ex of foam) {
        if (curSecs + ex.duration <= targetSecs) {
            currentRoutine.push(ex);
            curSecs += ex.duration + 5;
        }
    }

    if (currentRoutine.length < 3) {
        currentRoutine = strength.slice(0, 2).concat(stretch.slice(0, 2));
    }

    // Calculate total duration (exercises + dynamic prep times)
    totalTimeLeft = currentRoutine.reduce((acc, ex) => {
        const wordCount = ex.desc.split(" ").length;
        const prep = Math.max(10, Math.ceil(wordCount / 2.0)) + 3;
        return acc + ex.duration + prep;
    }, 0);
    updateTotalTimerDisplay();
}

function updateTotalTimerDisplay() {
    const min = Math.floor(totalTimeLeft / 60);
    const sec = totalTimeLeft % 60;
    totalTimerText.textContent = `${min}:${sec.toString().padStart(2, '0')}`;
}

function startWorkout() {
    currentExIndex = 0;
    loadExercise(true);
}

function loadExercise(startWithPrep = true) {
    if (currentExIndex >= currentRoutine.length) {
        finishWorkout();
        return;
    }

    const ex = currentRoutine[currentExIndex];
    isPrep = startWithPrep;

    // Dynamic Prep Timer
    const wordCount = ex.desc.split(" ").length;
    currentPrepTime = Math.max(10, Math.ceil(wordCount / 2.0)) + 3;

    timeLeft = isPrep ? currentPrepTime : ex.duration;

    isPaused = false;
    pauseBtn.textContent = 'Pauza';

    wProgress.textContent = `${currentExIndex + 1} / ${currentRoutine.length}`;

    const regionLabels = { LUMBAR: '🦴 Lumbalni', HIPS: '🦵 Kukovi', THORACIC: '🔄 Torakalni', CERVICAL: '🦒 Vratna' };
    wRegion.textContent = regionLabels[ex.region] || ex.region;

    exName.textContent = ex.name;
    exDesc.textContent = ex.desc;
    videoLink.href = ex.video;

    exerciseGif.src = ex.gif || '';

    if (isPrep) {
        prepLabel.style.display = 'block';
        timerText.style.color = 'var(--success)';
        circle.style.stroke = 'var(--success)';
        speak("Slijedi vježba: " + ex.name + ". " + ex.desc);
    } else {
        prepLabel.style.display = 'none';
        timerText.style.color = 'var(--primary)';
        circle.style.stroke = 'var(--primary)';
        playBeep(1100, 0.3);
        speak("Kreni!");
    }

    prevBtn.disabled = currentExIndex === 0 && isPrep;
    nextBtn.textContent = (currentExIndex === currentRoutine.length - 1 && !isPrep) ? 'Završi ✓' : 'Dalje ⟶';

    updateTimerText();
    updateTotalTimerDisplay(); // Ensure total timer is updated on exercise load
    setProgress(100);

    clearInterval(timerInterval);
    timerInterval = setInterval(tick, 1000);
}

function tick() {
    if (isPaused) return;

    if (timeLeft > 0) {
        timeLeft--;
        if (totalTimeLeft > 0) totalTimeLeft--;

        updateTimerText();
        updateTotalTimerDisplay();

        const maxDuration = isPrep ? currentPrepTime : currentRoutine[currentExIndex].duration;
        const percent = (timeLeft / maxDuration) * 100;
        setProgress(Math.max(0, percent));

        if (timeLeft <= 3 && timeLeft > 0) {
            playBeep(660, 0.1);
        }

        // Halfway announcement for two-sided exercises
        if (!isPrep && currentRoutine[currentExIndex].twoSides) {
            const half = Math.floor(currentRoutine[currentExIndex].duration / 2);
            if (timeLeft === half) {
                speak("Promijeni stranu");
            }
        }
    } else {
        clearInterval(timerInterval);
        if (isPrep) {
            loadExercise(false);
        } else {
            playBeep(1100, 0.25);
            if (currentExIndex === currentRoutine.length - 1) {
                setTimeout(finishWorkout, 1000);
            } else {
                setTimeout(() => {
                    currentExIndex++;
                    loadExercise(true);
                }, 1000);
            }
        }
    }
}

function updateTimerText() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    timerText.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ===== CONTROLS =====
pauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? '▶ Nastavi' : 'Pauza';
    if (isPaused) {
        window.speechSynthesis.pause();
    } else {
        window.speechSynthesis.resume();
    }
});

prevBtn.addEventListener('click', () => {
    window.speechSynthesis.cancel();
    if (!isPrep) {
        // Go back to prep of same exercise
        loadExercise(true);
    } else {
        if (currentExIndex > 0) {
            currentExIndex--;
            loadExercise(true);
        }
    }
    recalculateTotalTime();
});

nextBtn.addEventListener('click', () => {
    window.speechSynthesis.cancel();
    if (isPrep) {
        loadExercise(false);
    } else {
        if (currentExIndex === currentRoutine.length - 1) {
            finishWorkout();
        } else {
            currentExIndex++;
            loadExercise(true);
        }
    }
    recalculateTotalTime();
});

function recalculateTotalTime() {
    let remaining = timeLeft;
    // Add future exercises
    for (let i = currentExIndex + 1; i < currentRoutine.length; i++) {
        remaining += currentRoutine[i].duration + currentPrepTime;
    }
    // If we are in prep, add current exercise duration
    if (isPrep) {
        remaining += currentRoutine[currentExIndex].duration;
    }
    totalTimeLeft = remaining;
    updateTotalTimerDisplay();
}

// ===== FINISH WORKOUT =====
const motivations = [
    "Vaša kralježnica vam je zahvalna! 🦴",
    "Svaki trening je korak prema boljem zdravlju! 💪",
    "Konzistentnost je ključ – nastavite! 🔑",
    "Tijelo pamti svaki trud koji uložite! 🧠",
    "Mišići su aktivirani, disbalans se ispravlja! ⚖️"
];

function finishWorkout() {
    clearInterval(timerInterval);
    playFinishSound();
    speak("Bravo! Trening je završen, odličan posao za vašu kralježnicu.");
    saveProgress(selectedTime, currentRoutine.length);

    const motivText = document.getElementById('motivationalText');
    if (motivText) motivText.textContent = motivations[Math.floor(Math.random() * motivations.length)];

    const stats = document.getElementById('completeStats');
    if (stats) {
        stats.innerHTML = `
            <div class="stat-card"><span class="stat-number">${selectedTime}</span><span class="stat-label">minuta</span></div>
            <div class="stat-card"><span class="stat-number">${currentRoutine.length}</span><span class="stat-label">vježbi</span></div>
        `;
    }

    showView('completeView');
}

backHomeBtn.addEventListener('click', () => {
    window.speechSynthesis.cancel();
    updateStreakDisplay();
    showView('homeView');
});

// ===== STREAK TRACKER =====
function getStreak() {
    let history = JSON.parse(localStorage.getItem('spinecare_history') || '[]');
    if (history.length === 0) return 0;

    let streak = 0;
    let checkDate = new Date();
    checkDate.setHours(0, 0, 0, 0);

    // Check if trained today
    const todayStr = checkDate.toDateString();
    const trainedToday = history.some(h => new Date(h.date).toDateString() === todayStr);

    if (!trainedToday) {
        // Check yesterday, if not trained yesterday streak is 0
        checkDate.setDate(checkDate.getDate() - 1);
        const yesterdayStr = checkDate.toDateString();
        const trainedYesterday = history.some(h => new Date(h.date).toDateString() === yesterdayStr);
        if (!trainedYesterday) return 0;
    }

    // Count backwards
    while (true) {
        const dayStr = checkDate.toDateString();
        const trainedThisDay = history.some(h => new Date(h.date).toDateString() === dayStr);
        if (trainedThisDay) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
}

function updateStreakDisplay() {
    const streak = getStreak();
    const streakCount = document.getElementById('streakCount');
    const currentStreakEl = document.getElementById('currentStreak');
    if (streakCount) streakCount.textContent = streak;
    if (currentStreakEl) currentStreakEl.textContent = streak;
}

// ===== LOCAL STORAGE =====
function saveProgress(duration, exercisesCount) {
    let history = JSON.parse(localStorage.getItem('spinecare_history') || '[]');
    history.unshift({
        date: new Date().toISOString(),
        duration: duration,
        count: exercisesCount,
        regions: [...selectedRegions]
    });
    localStorage.setItem('spinecare_history', JSON.stringify(history));
    updateStreakDisplay();
}

function loadProgress() {
    let history = JSON.parse(localStorage.getItem('spinecare_history') || '[]');

    let totalMins = 0;
    const historyList = document.getElementById('historyList');
    historyList.innerHTML = '';

    history.forEach(item => {
        totalMins += item.duration;
        const d = new Date(item.date);
        const dateStr = `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()} ${d.getHours()}:${d.getMinutes().toString().padStart(2, '0')}`;

        const el = document.createElement('div');
        el.className = 'history-item';
        el.innerHTML = `
            <div class="history-item-left">
                <h3>Trening ${item.duration} min</h3>
                <p>Odrađeno vježbi: ${item.count}</p>
            </div>
            <div class="history-item-right">${dateStr}</div>
        `;
        historyList.appendChild(el);
    });

    document.getElementById('totalWorkouts').textContent = history.length;
    document.getElementById('totalMinutes').textContent = totalMins;
    updateStreakDisplay();

    if (history.length === 0) {
        historyList.innerHTML = '<p style="text-align:center; color: var(--text-muted); margin-top: 20px;">Još nema treninga.</p>';
    }
}

// ===== PWA INSTALL =====
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('installBanner').classList.remove('hidden');
});

const installBtn = document.getElementById('installBtn');
if (installBtn) {
    installBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            deferredPrompt = null;
            document.getElementById('installBanner').classList.add('hidden');
        }
    });
}

const dismissInstall = document.getElementById('dismissInstall');
if (dismissInstall) {
    dismissInstall.addEventListener('click', () => {
        document.getElementById('installBanner').classList.add('hidden');
    });
}

// ===== INIT =====
updateStreakDisplay();
