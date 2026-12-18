(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const config = window.SITE_CONFIG || {};
  let db = null;
  let currentLang = localStorage.getItem('toolnest-language') || 'en';
  let toastTimer;

  const dictionary = {
    en: {
      navHome:'Home',navTools:'Tools',navFiles:'Files',navContact:'Contact',admin:'Admin',heroEyebrow:'Simple · Fast · Free',heroTitle:'Useful tools.<br><span class="gradient-text">Zero fuss.</span>',heroLead:'A clean collection of everyday online tools. No account needed for the tools — just open and use.',exploreTools:'Explore tools',browseFiles:'Browse files',heroProof:'Free to use · Mobile friendly · Hindi + English',statTools:'Useful tools',statLanguages:'Languages',statBrowser:'Browser based tools',statSignup:'Sign-up required',toolsEyebrow:'THE TOOLBOX',toolsTitle:'Pick a tool. Get it done.',toolsLead:'Fast, practical utilities that run directly in your browser.',searchPlaceholder:'Search tools...',tagText:'TEXT',tagDeveloper:'DEVELOPER',tagSecurity:'SECURITY',caseTitle:'Text Case Converter',caseLead:'Switch text between uppercase, lowercase, title case and sentence case.',casePlaceholder:'Type or paste your text here...',upper:'UPPERCASE',lower:'lowercase',titleCase:'Title Case',sentenceCase:'Sentence case',ready:'Ready',copyResult:'Copy result ↗',wordTitle:'Word Counter',wordLead:'Count words, characters, sentences and reading time as you type.',wordPlaceholder:'Start typing...',words:'Words',characters:'Characters',sentences:'Sentences',readingTime:'Reading time',jsonTitle:'JSON Formatter',jsonLead:'Format, minify and validate JSON data with one click.',format:'Format',minify:'Minify',clear:'Clear',jsonWaiting:'Waiting for JSON',baseTitle:'Base64 Encoder / Decoder',baseLead:'Encode plain text to Base64 or decode it back. UTF-8 supported.',basePlaceholder:'Enter text or Base64...',encode:'Encode',decode:'Decode',passwordTitle:'Password Generator',passwordLead:'Create a random password in your browser.',length:'Length',includeUpper:'A–Z',includeLower:'a–z',includeNumbers:'0–9',includeSymbols:'Symbols',generatePassword:'Generate password',urlTitle:'URL Encoder / Decoder',urlLead:'Safely encode or decode text for use in URLs.',urlPlaceholder:'Enter URL text...',htmlTitle:'HTML Escape / Unescape',htmlLead:'Convert special HTML characters to entities and back.',htmlPlaceholder:'Enter HTML or text...',escapeHtml:'Escape HTML',unescapeHtml:'Unescape',noTools:'No matching tools. Try another search.',filesEyebrow:'PUBLIC LIBRARY',filesTitle:'Files & downloads.',filesLead:'Useful files shared by the site administrator.',filesAvailable:'files available',noFilesTitle:'Nothing uploaded yet',noFilesLead:'New downloads will appear here when the admin publishes them.',contactEyebrow:'SAY HELLO',contactTitle:'Have a question?<br><span class="gradient-text">Send a message.</span>',contactLead:'Found a bug or have an idea for a new tool? Send a note and it will reach the site admin.',contactPrivacy:'Your message is stored securely and only the admin can read it.',yourName:'Your name',yourEmail:'Email address',yourMessage:'Message',namePlaceholder:'Name',messagePlaceholder:'How can we help?',sendMessage:'Send message',privateArea:'PRIVATE AREA',adminTitle:'Admin dashboard.',adminLead:'Sign in to publish downloads and manage contact messages.',adminOnly:'Admin only',adminSignIn:'Administrator sign in',adminSignInLead:'Use the email and password created in your Supabase project.',email:'Email',password:'Password',signIn:'Sign in',dashboardReady:'Dashboard ready',signOut:'Sign out',publishFile:'Publish a file',publishFileLead:'Files are public and downloadable by visitors.',displayName:'Display name',fileDescription:'Description (optional)',chooseFile:'Choose file (max 25 MB)',uploadPublish:'Upload & publish',inbox:'Contact inbox',inboxLead:'Messages sent from the public contact form.',noMessages:'No messages yet.',backendNotice:'Backend is not configured yet. Browser tools work now. Follow README.md to connect Supabase and enable Admin, Contact and File Library.',footerLine:'Small tools. Big convenience.',copied:'Copied to clipboard.',copyFailed:'Could not copy. Please copy manually.',invalidJson:'Invalid JSON: ',validJson:'Valid JSON ✓',encoded:'Text encoded successfully.',decoded:'Text decoded successfully.',invalidBase64:'Invalid Base64 input.',invalidUrl:'Could not decode this URL text.',chooseCharacter:'Select at least one character type.',passwordGenerated:'New password generated.',messageSent:'Message sent successfully. Thank you!',messageFailed:'Could not send the message. Please try again later.',backendMissing:'Connect Supabase first. See README.md.',loginFailed:'Sign-in failed. Check your email and password.',notAdmin:'This account is not an administrator.',uploadSuccess:'File uploaded and published.',uploadFailed:'Upload failed. Check file size and Supabase setup.',delete:'Delete',markRead:'Mark read',unread:'Unread',read:'Read',messageDeleted:'Message deleted.',fileDeleted:'File removed.',confirmDelete:'Delete this item?',noFileAccess:'Unable to load files right now.',loading:'Loading...',file:'File',download:'Download',noFiles:'No files yet.',contactRequired:'Please complete all contact fields.',tooLarge:'File is larger than the 25 MB limit.',chooseAFile:'Please choose a file.',loginRequired:'Please sign in as an administrator.',messageMarked:'Message marked as read.',fileUploadOnlyAdmin:'Only the administrator can publish files.',publishedFiles:'Published files'
    },
    hi: {
      navHome:'होम',navTools:'टूल्स',navFiles:'फाइलें',navContact:'संपर्क',admin:'एडमिन',heroEyebrow:'आसान · तेज़ · मुफ्त',heroTitle:'काम के टूल्स।<br><span class="gradient-text">बिना झंझट।</span>',heroLead:'रोज़मर्रा के ऑनलाइन टूल्स का सरल संग्रह। टूल्स इस्तेमाल करने के लिए अकाउंट की जरूरत नहीं — बस खोलें और इस्तेमाल करें।',exploreTools:'टूल्स देखें',browseFiles:'फाइलें देखें',heroProof:'मुफ्त इस्तेमाल · मोबाइल फ्रेंडली · हिंदी + अंग्रेज़ी',statTools:'उपयोगी टूल्स',statLanguages:'भाषाएँ',statBrowser:'ब्राउज़र में चलते हैं',statSignup:'साइन-अप जरूरी नहीं',toolsEyebrow:'टूल बॉक्स',toolsTitle:'टूल चुनें और काम पूरा करें।',toolsLead:'तेज़ और उपयोगी टूल्स, जो सीधे आपके ब्राउज़र में चलते हैं।',searchPlaceholder:'टूल खोजें...',tagText:'टेक्स्ट',tagDeveloper:'डेवलपर',tagSecurity:'सुरक्षा',caseTitle:'Text Case Converter',caseLead:'टेक्स्ट को UPPERCASE, lowercase, Title Case और Sentence Case में बदलें।',casePlaceholder:'यहाँ टेक्स्ट लिखें या पेस्ट करें...',upper:'बड़े अक्षर',lower:'छोटे अक्षर',titleCase:'हर शब्द का पहला अक्षर बड़ा',sentenceCase:'वाक्य का पहला अक्षर बड़ा',ready:'तैयार',copyResult:'कॉपी करें ↗',wordTitle:'Word Counter',wordLead:'टाइप करते समय शब्द, अक्षर, वाक्य और पढ़ने का समय गिनें।',wordPlaceholder:'लिखना शुरू करें...',words:'शब्द',characters:'अक्षर',sentences:'वाक्य',readingTime:'पढ़ने का समय',jsonTitle:'JSON Formatter',jsonLead:'एक क्लिक में JSON को फॉर्मेट, मिनिफाई और वैलिडेट करें।',format:'फॉर्मेट',minify:'मिनिफाई',clear:'साफ करें',jsonWaiting:'JSON का इंतज़ार',baseTitle:'Base64 Encoder / Decoder',baseLead:'साधारण टेक्स्ट को Base64 में बदलें या वापस डिकोड करें। UTF-8 सपोर्ट।',basePlaceholder:'टेक्स्ट या Base64 डालें...',encode:'Encode करें',decode:'Decode करें',passwordTitle:'Password Generator',passwordLead:'अपने ब्राउज़र में रैंडम पासवर्ड बनाएँ।',length:'लंबाई',includeUpper:'A–Z',includeLower:'a–z',includeNumbers:'0–9',includeSymbols:'Symbols',generatePassword:'पासवर्ड बनाएँ',urlTitle:'URL Encoder / Decoder',urlLead:'URL में उपयोग के लिए टेक्स्ट को सुरक्षित तरीके से Encode या Decode करें।',urlPlaceholder:'URL टेक्स्ट डालें...',htmlTitle:'HTML Escape / Unescape',htmlLead:'HTML के विशेष अक्षरों को entities में बदलें और वापस लाएँ।',htmlPlaceholder:'HTML या टेक्स्ट डालें...',escapeHtml:'HTML Escape',unescapeHtml:'Unescape',noTools:'कोई टूल नहीं मिला। दूसरा शब्द खोजें।',filesEyebrow:'पब्लिक लाइब्रेरी',filesTitle:'फाइलें और डाउनलोड।',filesLead:'वेबसाइट एडमिन द्वारा साझा की गई उपयोगी फाइलें।',filesAvailable:'फाइलें उपलब्ध',noFilesTitle:'अभी कोई फाइल अपलोड नहीं हुई',noFilesLead:'एडमिन द्वारा प्रकाशित की गई फाइलें यहाँ दिखाई देंगी।',contactEyebrow:'संपर्क करें',contactTitle:'कोई सवाल है?<br><span class="gradient-text">मैसेज भेजें।</span>',contactLead:'कोई समस्या मिली या नए टूल का सुझाव है? मैसेज भेजें, यह वेबसाइट एडमिन तक पहुँचेगा।',contactPrivacy:'आपका मैसेज सुरक्षित रूप से सेव होगा और केवल एडमिन उसे पढ़ सकेगा।',yourName:'आपका नाम',yourEmail:'ईमेल पता',yourMessage:'मैसेज',namePlaceholder:'नाम',messagePlaceholder:'हम आपकी क्या मदद कर सकते हैं?',sendMessage:'मैसेज भेजें',privateArea:'निजी क्षेत्र',adminTitle:'एडमिन डैशबोर्ड।',adminLead:'डाउनलोड प्रकाशित करने और संपर्क संदेश देखने के लिए साइन इन करें।',adminOnly:'केवल एडमिन',adminSignIn:'एडमिन साइन इन',adminSignInLead:'अपने Supabase प्रोजेक्ट में बनाए गए ईमेल और पासवर्ड का उपयोग करें।',email:'ईमेल',password:'पासवर्ड',signIn:'साइन इन',dashboardReady:'डैशबोर्ड तैयार',signOut:'साइन आउट',publishFile:'फाइल प्रकाशित करें',publishFileLead:'फाइलें सार्वजनिक होंगी और सभी विज़िटर डाउनलोड कर सकेंगे।',displayName:'दिखाने के लिए नाम',fileDescription:'विवरण (वैकल्पिक)',chooseFile:'फाइल चुनें (अधिकतम 25 MB)',uploadPublish:'अपलोड और प्रकाशित करें',inbox:'संपर्क संदेश',inboxLead:'पब्लिक Contact Form से आए संदेश।',noMessages:'अभी कोई संदेश नहीं।',backendNotice:'अभी Backend सेटअप नहीं है। ब्राउज़र वाले टूल काम कर रहे हैं। Supabase जोड़ने और Admin, Contact व File Library चालू करने के लिए README.md देखें।',footerLine:'छोटे टूल्स। बड़ी सुविधा।',copied:'क्लिपबोर्ड में कॉपी हो गया।',copyFailed:'कॉपी नहीं हुआ। कृपया मैन्युअल कॉपी करें।',invalidJson:'गलत JSON: ',validJson:'JSON सही है ✓',encoded:'टेक्स्ट सफलतापूर्वक Encode हुआ।',decoded:'टेक्स्ट सफलतापूर्वक Decode हुआ।',invalidBase64:'Base64 इनपुट गलत है।',invalidUrl:'यह URL टेक्स्ट Decode नहीं हो सका।',chooseCharacter:'कम से कम एक कैरेक्टर टाइप चुनें।',passwordGenerated:'नया पासवर्ड बन गया।',messageSent:'मैसेज भेज दिया गया। धन्यवाद!',messageFailed:'मैसेज नहीं भेजा जा सका। बाद में फिर कोशिश करें।',backendMissing:'पहले Supabase कनेक्ट करें। README.md देखें।',loginFailed:'साइन इन नहीं हुआ। ईमेल और पासवर्ड जाँचें।',notAdmin:'यह अकाउंट एडमिन नहीं है।',uploadSuccess:'फाइल अपलोड और प्रकाशित हो गई।',uploadFailed:'अपलोड नहीं हुआ। फाइल का आकार और Supabase सेटअप जाँचें।',delete:'हटाएँ',markRead:'पढ़ा हुआ करें',unread:'नया',read:'पढ़ा हुआ',messageDeleted:'संदेश हटा दिया गया।',fileDeleted:'फाइल हटा दी गई।',confirmDelete:'क्या इसे हटाना है?',noFileAccess:'अभी फाइलें लोड नहीं हो सकीं।',loading:'लोड हो रहा है...',file:'फाइल',download:'डाउनलोड',noFiles:'अभी कोई फाइल नहीं।',contactRequired:'कृपया संपर्क फॉर्म की सभी जानकारी भरें।',tooLarge:'फाइल 25 MB की सीमा से बड़ी है।',chooseAFile:'कृपया फाइल चुनें।',loginRequired:'कृपया एडमिन के रूप में साइन इन करें।',messageMarked:'संदेश पढ़ा हुआ मार्क हो गया।',fileUploadOnlyAdmin:'फाइल केवल एडमिन प्रकाशित कर सकता है।'
    }
  };

  const t = key => (dictionary[currentLang] && dictionary[currentLang][key]) || dictionary.en[key] || key;
  function applyLanguage() {
    document.documentElement.lang = currentLang === 'hi' ? 'hi' : 'en';
    $$('[data-i18n]').forEach(el => { const value = t(el.dataset.i18n); if (value && value.includes('<')) el.innerHTML = value; else if (value) el.textContent = value; });
    $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $('#languageToggle').textContent = currentLang === 'en' ? 'हिंदी' : 'English';
  }
  function toast(message) {
    const el = $('#toast'); el.textContent = message; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }
  async function copyText(value) {
    if (!value) { toast(currentLang === 'hi' ? 'कॉपी करने के लिए कोई आउटपुट नहीं है।' : 'Nothing to copy yet.'); return; }
    try { await navigator.clipboard.writeText(value); toast(t('copied')); }
    catch { toast(t('copyFailed')); }
  }
  function downloadText(filename, content, type='text/plain;charset=utf-8') {
    const url = URL.createObjectURL(new Blob([content], {type}));
    const a = document.createElement('a'); a.href = url; a.download = filename; document.body.append(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  }
  function setStatus(id, message, bad=false) { const el = $(id); if (!el) return; el.textContent = message; el.style.color = bad ? '#ff9b9b' : ''; }

  // Text case converter
  const caseInput = $('#caseInput');
  $$('[data-case]').forEach(button => button.addEventListener('click', () => {
    let value = caseInput.value; const mode = button.dataset.case;
    if (mode === 'upper') value = value.toUpperCase();
    if (mode === 'lower') value = value.toLowerCase();
    if (mode === 'title') value = value.toLowerCase().replace(/(^|\s|[-'])\p{L}/gu, m => m.toUpperCase());
    if (mode === 'sentence') value = value.toLowerCase().replace(/(^\s*[\p{L}]|[.!?]\s+[\p{L}])/gu, m => m.toUpperCase());
    caseInput.value = value; setStatus('#caseStatus', t('ready'));
  }));
  $('#copyCase').addEventListener('click', () => copyText(caseInput.value));

  // Word counter
  function updateWordStats() {
    const value = $('#wordInput').value; const trimmed = value.trim();
    const words = trimmed ? (trimmed.match(/\S+/g) || []).length : 0;
    const sentences = (value.match(/[.!?]+(?=\s|$)/g) || []).length + (trimmed && !/[.!?]$/.test(trimmed) ? (trimmed ? 1 : 0) : 0);
    $('#wordCount').textContent = words.toLocaleString(); $('#charCount').textContent = value.length.toLocaleString();
    $('#sentenceCount').textContent = (trimmed ? sentences : 0).toLocaleString(); $('#readTime').textContent = `${Math.ceil(words/200)} min`;
  }
  $('#wordInput').addEventListener('input', updateWordStats);

  // JSON
  $('#jsonFormat').addEventListener('click', () => { try { $('#jsonInput').value = JSON.stringify(JSON.parse($('#jsonInput').value), null, 2); setStatus('#jsonStatus', t('validJson')); } catch(e) { setStatus('#jsonStatus', t('invalidJson') + e.message, true); } });
  $('#jsonMinify').addEventListener('click', () => { try { $('#jsonInput').value = JSON.stringify(JSON.parse($('#jsonInput').value)); setStatus('#jsonStatus', t('validJson')); } catch(e) { setStatus('#jsonStatus', t('invalidJson') + e.message, true); } });
  $('#jsonClear').addEventListener('click', () => { $('#jsonInput').value=''; setStatus('#jsonStatus',t('jsonWaiting')); });
  $('#copyJson').addEventListener('click', () => copyText($('#jsonInput').value));

  // Base64 (UTF-8 safe)
  function bytesToBase64(bytes) { let binary=''; const chunk=0x8000; for(let i=0;i<bytes.length;i+=chunk) binary += String.fromCharCode(...bytes.subarray(i,i+chunk)); return btoa(binary); }
  function base64ToBytes(value) { const binary = atob(value.replace(/\s/g,'')); const bytes = new Uint8Array(binary.length); for(let i=0;i<binary.length;i++) bytes[i] = binary.charCodeAt(i); return bytes; }
  $('#baseEncode').addEventListener('click', () => { try { $('#baseInput').value = bytesToBase64(new TextEncoder().encode($('#baseInput').value)); setStatus('#baseStatus',t('encoded')); } catch { setStatus('#baseStatus',t('invalidBase64'),true); } });
  $('#baseDecode').addEventListener('click', () => { try { $('#baseInput').value = new TextDecoder('utf-8',{fatal:true}).decode(base64ToBytes($('#baseInput').value)); setStatus('#baseStatus',t('decoded')); } catch { setStatus('#baseStatus',t('invalidBase64'),true); } });
  $('#baseClear').addEventListener('click', () => { $('#baseInput').value=''; setStatus('#baseStatus',t('ready')); });
  $('#copyBase').addEventListener('click', () => copyText($('#baseInput').value));

  // Password generator
  $('#passwordLength').addEventListener('input', e => $('#passwordLengthValue').textContent=e.target.value);
  function secureRandomIndex(max) { const data = new Uint32Array(1); crypto.getRandomValues(data); return data[0] % max; }
  $('#generatePassword').addEventListener('click', () => {
    const sets=[]; if ($('#pwUpper').checked) sets.push('ABCDEFGHJKLMNPQRSTUVWXYZ'); if ($('#pwLower').checked) sets.push('abcdefghijkmnopqrstuvwxyz'); if ($('#pwNumbers').checked) sets.push('23456789'); if ($('#pwSymbols').checked) sets.push('!@#$%^&*()-_=+[]{}?');
    if (!sets.length) { toast(t('chooseCharacter')); return; }
    const all=sets.join(''); const length=Number($('#passwordLength').value); const chars=sets.map(s => s[secureRandomIndex(s.length)]);
    while(chars.length<length) chars.push(all[secureRandomIndex(all.length)]);
    for(let i=chars.length-1;i>0;i--){const j=secureRandomIndex(i+1);[chars[i],chars[j]]=[chars[j],chars[i]];}
    $('#passwordOutput').textContent=chars.join(''); toast(t('passwordGenerated'));
  });
  $('#copyPassword').addEventListener('click', () => copyText($('#passwordOutput').textContent));
  $('#generatePassword').click();

  // URL tools
  $('#urlEncode').addEventListener('click', () => { $('#urlInput').value=encodeURIComponent($('#urlInput').value); setStatus('#urlStatus',t('encoded')); });
  $('#urlDecode').addEventListener('click', () => { try { $('#urlInput').value=decodeURIComponent($('#urlInput').value); setStatus('#urlStatus',t('decoded')); } catch { setStatus('#urlStatus',t('invalidUrl'),true); } });
  $('#urlClear').addEventListener('click', () => { $('#urlInput').value=''; setStatus('#urlStatus',t('ready')); });
  $('#copyUrl').addEventListener('click', () => copyText($('#urlInput').value));

  // HTML escape / unescape
  $('#htmlEscape').addEventListener('click', () => { $('#htmlInput').value=$('#htmlInput').value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); setStatus('#htmlStatus',t('encoded')); });
  $('#htmlUnescape').addEventListener('click', () => { const box=document.createElement('textarea'); box.innerHTML=$('#htmlInput').value; $('#htmlInput').value=box.value; setStatus('#htmlStatus',t('decoded')); });
  $('#htmlClear').addEventListener('click', () => { $('#htmlInput').value=''; setStatus('#htmlStatus',t('ready')); });
  $('#copyHtml').addEventListener('click', () => copyText($('#htmlInput').value));

  // Search, language, nav
  $('#toolSearch').addEventListener('input', e => {
    const q=e.target.value.toLowerCase(); let visible=0;
    $$('[data-tool-card]').forEach(card => { const match=card.textContent.toLowerCase().includes(q) || card.dataset.toolCard.includes(q); card.classList.toggle('hidden',!match); if(match)visible++; });
    $('#noTools').classList.toggle('hidden',visible!==0);
  });
  $('#languageToggle').addEventListener('click', () => { currentLang=currentLang==='en'?'hi':'en'; localStorage.setItem('toolnest-language',currentLang); applyLanguage(); });
  $('#menuToggle').addEventListener('click', () => $('.main-nav').classList.toggle('open'));
  $$('.main-nav a').forEach(a => a.addEventListener('click', () => $('.main-nav').classList.remove('open')));
  $('#year').textContent = new Date().getFullYear(); applyLanguage();
  document.addEventListener('keydown', e => { if(e.key==='/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();$('#toolSearch').focus();} });

  // Supabase setup and public backend
  const isConfigured = typeof window.supabase !== 'undefined' && config.SUPABASE_URL && !config.SUPABASE_URL.includes('YOUR-PROJECT') && config.SUPABASE_PUBLISHABLE_KEY && !config.SUPABASE_PUBLISHABLE_KEY.includes('YOUR_');
  if (isConfigured) {
    try { db = window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_PUBLISHABLE_KEY); $('#backendNotice').classList.add('hidden'); }
    catch (err) { console.error(err); }
  }
  function requireBackend() { if (!db) { toast(t('backendMissing')); return false; } return true; }
  function escapeHtml(value='') { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function formatBytes(bytes=0) { if(bytes<1024)return `${bytes} B`; if(bytes<1024*1024)return `${(bytes/1024).toFixed(1)} KB`; return `${(bytes/1024/1024).toFixed(1)} MB`; }
  function formatDate(value) { try { return new Intl.DateTimeFormat(currentLang==='hi'?'hi-IN':'en-IN',{dateStyle:'medium',timeStyle:'short'}).format(new Date(value)); } catch { return value; } }
  async function loadFiles() {
    if (!db) return;
    const {data,error}=await db.from('public_files').select('id,display_name,description,file_name,object_path,content_type,size_bytes,created_at').order('created_at',{ascending:false});
    if(error){console.error(error);$('#fileList').innerHTML=`<div class="empty-state">${escapeHtml(t('noFileAccess'))}</div>`;return;}
    const rows=data||[]; $('#fileCount').innerHTML=`${rows.length} <span>${escapeHtml(t('filesAvailable'))}</span>`;
    if(!rows.length){$('#fileList').innerHTML=`<div class="empty-state"><div class="empty-icon">⇩</div><strong>${escapeHtml(t('noFilesTitle'))}</strong><p>${escapeHtml(t('noFilesLead'))}</p></div>`;return;}
    $('#fileList').innerHTML=rows.map(file=>{
      const {data:urlData}=db.storage.from(config.STORAGE_BUCKET||'public-files').getPublicUrl(file.object_path);
      return `<div class="file-row"><div class="file-type-icon">${escapeHtml((file.file_name.split('.').pop()||'FILE').slice(0,4).toUpperCase())}</div><div class="file-info"><strong>${escapeHtml(file.display_name)}</strong><span>${escapeHtml(file.description||file.file_name)} · ${formatBytes(file.size_bytes)} · ${formatDate(file.created_at)}</span></div><a class="download-link" href="${escapeHtml(urlData.publicUrl)}" target="_blank" rel="noopener noreferrer" download="${escapeHtml(file.file_name)}">⇩ ${escapeHtml(t('download'))}</a></div>`;
    }).join('');
  }

  // Contact messages: public INSERT only; RLS limits who can read them.
  $('#contactForm').addEventListener('submit', async e => {
    e.preventDefault();
    if (!requireBackend()) return;

    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    const name = String(values.name || '').trim();
    const email = String(values.email || '').trim();
    const message = String(values.message || '').trim();
    const status = $('#contactStatus');
    const button = $('button[type="submit"]', form);

    const fieldChecks = [
      {
        valid: name.length >= 2 && name.length <= 80,
        element: form.elements.namedItem('name'),
        label: currentLang === 'hi' ? 'नाम (कम से कम 2 अक्षर)' : 'Name (at least 2 characters)'
      },
      {
        valid: email.length >= 5 && email.length <= 254,
        element: form.elements.namedItem('email'),
        label: currentLang === 'hi' ? 'ईमेल पता (कम से कम 5 अक्षर)' : 'Email address (at least 5 characters)'
      },
      {
        valid: message.length >= 5 && message.length <= 3000,
        element: form.elements.namedItem('message'),
        label: currentLang === 'hi' ? 'मैसेज (कम से कम 5 अक्षर)' : 'Message (at least 5 characters)'
      }
    ];
    const invalidFields = fieldChecks.filter(field => !field.valid);
    if (invalidFields.length) {
      const labels = invalidFields.map(field => field.label).join(', ');
      status.textContent = currentLang === 'hi'
        ? 'कृपया यह जानकारी जाँचें: ' + labels
        : 'Please check these fields: ' + labels;
      invalidFields[0].element?.focus();
      return;
    }

    button.disabled = true;
    status.textContent = t('loading');
    try {
      const { error } = await db.from('contact_messages').insert({ name, email, message });
      if (error) throw error;
      form.reset();
      status.textContent = t('messageSent');
    } catch (error) {
      console.error('ToolNest contact form failed:', error);
      status.textContent = 'Message could not be sent: ' + (error?.message || 'Network error. Please try again.');
    } finally {
      button.disabled = false;
    }
  });

  // Admin sign-in and dashboard
  async function verifyAdmin(user) {
    const {data,error}=await db.from('site_admins').select('user_id').eq('user_id',user.id).maybeSingle();
    if(error || !data){await db.auth.signOut();throw new Error(t('notAdmin'));}
    return true;
  }
  async function showAdmin(user) {
    $('#adminLoginCard').classList.add('hidden'); $('#adminDashboard').classList.remove('hidden'); $('#adminEmail').textContent=user.email||'';
    await Promise.all([loadAdminFiles(),loadMessages()]);
  }
  async function loadAdminFiles() {
    await loadFiles();
    const {data,error}=await db.from('public_files').select('id,display_name,file_name,object_path,size_bytes,created_at').order('created_at',{ascending:false}).limit(100);
    if(error){console.error(error);$('#adminFileList').innerHTML=`<p class="muted">${escapeHtml(error.message)}</p>`;return;}
    const rows=data||[];
    if(!rows.length){$('#adminFileList').innerHTML=`<p class="muted">${escapeHtml(t('noFiles'))}</p>`;return;}
    $('#adminFileList').innerHTML=rows.map(file=>`<article class="message-item"><strong>${escapeHtml(file.display_name)}</strong><p>${escapeHtml(file.file_name)} · ${formatBytes(file.size_bytes)}</p><small>${formatDate(file.created_at)}</small><div class="message-actions"><button class="small-button" data-delete-file="${escapeHtml(file.id)}">${escapeHtml(t('delete'))}</button></div></article>`).join('');
  }
  async function loadMessages() {
    const {data,error}=await db.from('contact_messages').select('id,name,email,message,created_at,is_read').order('created_at',{ascending:false}).limit(100);
    if(error){console.error(error);$('#messageList').innerHTML=`<p class="muted">${escapeHtml(error.message)}</p>`;return;}
    const rows=data||[];
    if(!rows.length){$('#messageList').innerHTML=`<p class="muted">${escapeHtml(t('noMessages'))}</p>`;return;}
    $('#messageList').innerHTML=rows.map(item=>`<article class="message-item"><strong>${escapeHtml(item.name)}</strong> · <a href="mailto:${escapeHtml(item.email)}">${escapeHtml(item.email)}</a><p>${escapeHtml(item.message)}</p><small>${formatDate(item.created_at)} · ${item.is_read?t('read'):t('unread')}</small><div class="message-actions">${item.is_read?'':`<button class="small-button" data-read-message="${item.id}">${escapeHtml(t('markRead'))}</button>`}<button class="small-button" data-delete-message="${item.id}">${escapeHtml(t('delete'))}</button></div></article>`).join('');
  }
  $('#adminLoginForm').addEventListener('submit', async e => {
    e.preventDefault(); if(!requireBackend())return;
    const form=e.currentTarget; const values=Object.fromEntries(new FormData(form).entries()); const button=$('button[type="submit"]',form); button.disabled=true; $('#adminLoginStatus').textContent=t('loading');
    const {data,error}=await db.auth.signInWithPassword({email:values.email,password:values.password}); button.disabled=false;
    if(error){$('#adminLoginStatus').textContent=t('loginFailed');return;}
    try{await verifyAdmin(data.user);$('#adminLoginStatus').textContent='';await showAdmin(data.user);}catch(err){$('#adminLoginStatus').textContent=err.message||t('notAdmin');}
  });
  $('#adminLogout').addEventListener('click', async()=>{if(!db)return;await db.auth.signOut();$('#adminDashboard').classList.add('hidden');$('#adminLoginCard').classList.remove('hidden');$('#adminLoginForm').reset();});

  $('#uploadForm').addEventListener('submit', async e => {
    e.preventDefault(); if(!requireBackend())return;
    const form=e.currentTarget; const values=Object.fromEntries(new FormData(form).entries()); const file=values.file;
    if(!file || !file.name){$('#uploadStatus').textContent=t('chooseAFile');return;}
    if(file.size>(config.MAX_UPLOAD_BYTES||25*1024*1024)){ $('#uploadStatus').textContent=t('tooLarge');return; }
    const button=$('button[type="submit"]',form); button.disabled=true; $('#uploadStatus').textContent=t('loading');
    const cleanName=file.name.replace(/[^a-zA-Z0-9._-]/g,'_'); const path=`${crypto.randomUUID()}-${cleanName}`; const bucket=config.STORAGE_BUCKET||'public-files';
    const uploaded=await db.storage.from(bucket).upload(path,file,{cacheControl:'3600',upsert:false,contentType:file.type||'application/octet-stream'});
    if(uploaded.error){console.error(uploaded.error);button.disabled=false;$('#uploadStatus').textContent=t('uploadFailed');return;}
    const saved=await db.from('public_files').insert({display_name:values.displayName.trim(),description:(values.description||'').trim(),file_name:file.name,object_path:path,content_type:file.type||'application/octet-stream',size_bytes:file.size});
    if(saved.error){console.error(saved.error);await db.storage.from(bucket).remove([path]);button.disabled=false;$('#uploadStatus').textContent=t('uploadFailed');return;}
    form.reset();button.disabled=false;$('#uploadStatus').textContent=t('uploadSuccess');await loadAdminFiles();
  });

  $('#messageList').addEventListener('click', async e => {
    if(!db)return;
    const readButton=e.target.closest('[data-read-message]');
    const deleteButton=e.target.closest('[data-delete-message]');
    if(readButton){
      const id=readButton.dataset.readMessage;
      const {error}=await db.from('contact_messages').update({is_read:true}).eq('id',id);
      if(error){console.error(error);toast(error.message);return;}
      toast(t('messageMarked'));
      await loadMessages();
    }
    if(deleteButton){
      if(!confirm(t('confirmDelete')))return;
      const {error}=await db.from('contact_messages').delete().eq('id',deleteButton.dataset.deleteMessage);
      if(error){console.error(error);toast(error.message);return;}
      toast(t('messageDeleted'));
      await loadMessages();
    }
  });

  // Handle file deletes at document level so clicks keep working after list re-renders.
  document.addEventListener('click', async e => {
    const target = e.target instanceof Element ? e.target : null;
    const deleteFileButton = target?.closest('[data-delete-file]');
    if (!db || !deleteFileButton) return;
    if (!confirm(t('confirmDelete'))) return;

    deleteFileButton.disabled = true;
    const id = deleteFileButton.dataset.deleteFile;
    try {
      const { data: authData, error: authError } = await db.auth.getUser();
      if (authError || !authData?.user) throw new Error(t('loginRequired'));
      await verifyAdmin(authData.user);

      const { data: file, error: findError } = await db
        .from('public_files')
        .select('id, object_path')
        .eq('id', id)
        .maybeSingle();

      if (findError) throw findError;
      if (!file) throw new Error('This file record was not found. Refresh the page and try again.');

      const bucket = config.STORAGE_BUCKET || 'public-files';

      // Some old library entries may have metadata but no object in Storage.
      // In that case, still allow the admin to remove the stale metadata row.
      const storage = db.storage.from(bucket);
      const { data: matchingObjects, error: listError } = await storage.list('', {
        search: file.object_path,
        limit: 10
      });
      if (listError) throw listError;

      const objectExists = (matchingObjects || []).some(item => item.name === file.object_path);
      if (objectExists) {
        const { error: storageError } = await storage.remove([file.object_path]);
        if (storageError) throw storageError;
      }

      const { error: metadataError } = await db
        .from('public_files')
        .delete()
        .eq('id', id);
      if (metadataError) {
        console.error('File metadata deletion failed after object removal:', metadataError);
        throw new Error('Storage file was removed, but its list record could not be deleted: ' + metadataError.message);
      }

      toast(t('fileDeleted'));
      await Promise.all([loadAdminFiles(), loadFiles()]);
    } catch (error) {
      console.error('ToolNest file delete failed:', error);
      toast('Delete failed: ' + (error?.message || String(error)));
      deleteFileButton.disabled = false;
    }
  });

  // Restore admin session on reload, but still verify database admin membership.
  if(db){
    loadFiles();
    db.auth.getSession().then(async({data})=>{if(data.session?.user){try{await verifyAdmin(data.session.user);await showAdmin(data.session.user);}catch(err){console.warn(err);}}});
    db.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'){ $('#adminDashboard').classList.add('hidden'); $('#adminLoginCard').classList.remove('hidden'); } else if(event==='SIGNED_IN' && session?.user){ setTimeout(async()=>{try{await verifyAdmin(session.user);await showAdmin(session.user);}catch(err){$('#adminLoginStatus').textContent=err.message||t('notAdmin');}},0);}});
  }
})();
