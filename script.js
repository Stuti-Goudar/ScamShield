
/* ==========================================
   SCAMSHIELD - CYBER SAFETY CHATBOT
   Rule-based chatbot with question matching
   ========================================== */

const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const clearBtn = document.getElementById("clearBtn");

const STORAGE_KEY = "scamshield_chat_history";

/* ==========================================
   QUESTION AND ANSWER DATABASE
   Each answer has alternative question phrases.
   ========================================== */

const faqs = [
    
{
    question: "Hello",
    aliases: ["hello", "hi", "hey", "hii", "hiii", "good morning", "good afternoon", "good evening"],
    answer: "Hello! 👋 Welcome to ScamShield. I am your Cyber Safety Assistant. I can help you learn about online scams, UPI fraud, phishing, password safety and cybercrime reporting. What would you like to know?"
},
{
    question: "How are you?",
    aliases: ["how are you", "how r u", "how are you doing", "how are u"],
    answer: "I'm doing great! 😊 I'm ready to help you stay safe online. Ask me anything about cybersecurity!"
},
{
    question: "Thank you",
    aliases: ["thank you", "thanks", "thank u", "thx"],
    answer: "You're welcome! 😊 Stay alert, stay informed and stay safe online. Remember: Think before you click!"
},
{
    question: "Bye",
    aliases: ["bye", "goodbye", "see you", "see you later", "take care"],
    answer: "Goodbye! 👋 Thank you for using ScamShield. Stay cyber-safe, never share your OTP or PIN, and remember to think before you click. See you again! 🌐"
},


    {
        question: "What is cybersecurity?",
        aliases: ["what is cybersecurity", "define cybersecurity", "meaning of cybersecurity"],
        answer: "Cybersecurity is the practice of protecting computers, mobile phones, networks and personal information from digital attacks, theft and unauthorised access. It helps keep your digital activities safe."
    },

    {
        question: "What is cybercrime?",
        aliases: ["what is cybercrime", "define cybercrime", "meaning of cybercrime"],
        answer: "Cybercrime refers to illegal activities carried out using computers, mobile phones or the internet. Examples include online fraud, identity theft, hacking, phishing and cyberbullying."
    },

    {
        question: "What are the common types of cyberattacks?",
        aliases: ["what are the common types of cyberattacks", "common types of cyber attacks", "types of cyberattacks", "different types of cyber attacks"],
        answer: "Common types of cyberattacks include:\n\n1. Phishing – tricking people into revealing personal information.\n2. Malware – harmful software that damages or accesses devices.\n3. Ransomware – locking files and demanding payment.\n4. Password attacks – attempting to steal or guess passwords.\n5. Denial-of-Service attacks – making online services unavailable.\n6. Identity theft – misusing someone's personal information.\n7. Social engineering – manipulating people into sharing confidential information."
    },

    {
        question: "How can I stay safe online?",
        aliases: ["how can i stay safe online", "how to stay safe on internet", "how do i protect myself online", "internet safety tips"],
        answer: "Follow these online safety practices:\n\n1. Use strong and unique passwords.\n2. Never share OTPs, PINs or passwords.\n3. Avoid clicking suspicious links.\n4. Enable two-factor authentication.\n5. Keep your phone and apps updated.\n6. Avoid unknown downloads.\n7. Use trusted websites for payments.\n8. Never share sensitive information with strangers."
    },

    {
        question: "Why is online security important?",
        aliases: ["why is online security important", "importance of online security", "why cybersecurity is important"],
        answer: "Online security is important because it protects your personal information, banking details, passwords and digital identity. It helps prevent financial loss, identity theft, privacy violations and unauthorised access to your accounts."
    },

    {
        question: "What is UPI fraud?",
        aliases: ["what is upi fraud", "define upi fraud", "meaning of upi fraud"],
        answer: "UPI fraud is a type of online payment scam in which criminals trick people into transferring money or revealing confidential payment information. Never share your UPI PIN or approve an unknown payment request."
    },

    {
        question: "How can I identify a fake UPI payment?",
        aliases: ["how can i identify a fake upi payment", "how to identify fake upi payment", "how to check fake upi payment", "fake upi screenshot"],
        answer: "To identify a fake UPI payment:\n\n1. Check your bank account balance or official transaction history.\n2. Do not trust payment screenshots alone.\n3. Verify whether the money was actually credited.\n4. Never scan a QR code or enter your UPI PIN just to receive money.\n5. Do not hand over goods until payment is confirmed."
    },

    {
        question: "Can someone steal money using my UPI ID?",
        aliases: ["can someone steal money using my upi id", "can money be stolen using upi id", "is sharing upi id dangerous", "can someone hack my upi using my id"],
        answer: "Simply knowing your UPI ID generally does not allow someone to withdraw money from your account. However, scammers may use it to send fraudulent collect requests or trick you. Never approve unknown payment requests or share your UPI PIN."
    },

    {
        question: "Should I share my UPI PIN with anyone?",
        aliases: ["should i share my upi pin with anyone", "can i share my upi pin", "is it safe to share upi pin", "should i tell my upi pin"],
        answer: "NO. Never share your UPI PIN with anyone, including people claiming to be bank officials or customer support agents. Your UPI PIN is confidential and is used to authorise payments."
    },

    {
        question: "What should I do if money is deducted without my permission?",
        aliases: ["what should i do if money is deducted without my permission", "money deducted without permission", "unauthorised money deduction", "money stolen from bank account"],
        answer: "Act immediately:\n\n1. Contact your bank using its official customer-care number.\n2. Report the unauthorised transaction and request that further transactions be stopped where possible.\n3. Call India's cyber financial fraud helpline 1930 as soon as possible.\n4. Report the incident at https://cybercrime.gov.in/.\n5. Save transaction IDs, messages and screenshots.\n6. Never share your OTP, PIN or password with anyone."
    },

    {
        question: "What is phishing?",
        aliases: ["what is phishing", "define phishing", "meaning of phishing"],
        answer: "Phishing is an online scam in which criminals pretend to be trusted organisations through fake emails, messages or websites to steal passwords, banking details and personal information."
    },

    {
        question: "How can I identify a phishing email?",
        aliases: ["how can i identify a phishing email", "how to identify phishing email", "how do i recognise a phishing email", "signs of phishing email"],
        answer: "Look for these warning signs:\n\n1. Unknown or suspicious sender address.\n2. Urgent messages asking you to act immediately.\n3. Unexpected attachments.\n4. Spelling and grammar mistakes.\n5. Links leading to unfamiliar websites.\n6. Requests for passwords, OTPs or banking information.\n\nDo not click suspicious links or open unexpected attachments."
    },

    {
        question: "What should I do if I click a fake link?",
        aliases: ["what should i do if i click a fake link", "what if i clicked a phishing link", "i clicked a suspicious link", "clicked a fake website link", "i accidentally clicked a scam link"],
        answer: "Do not panic. Take these steps:\n\n1. Close the suspicious website.\n2. Do not enter personal or banking details.\n3. If you downloaded a file, do not open it; delete it if safe to do so and scan your device.\n4. If you entered a password, change it immediately using the official website or app.\n5. If you shared banking details or approved a payment, contact your bank immediately.\n6. Report financial cyber fraud by calling 1930 in India."
    },

    {
        question: "How can I identify a fake website?",
        aliases: ["how can i identify a fake website", "how to identify fake website", "how to check whether a website is fake", "signs of fake website"],
        answer: "Check these things before trusting a website:\n\n1. Carefully inspect the website address and spelling.\n2. Look for unusual domain names.\n3. Check for suspicious offers and unrealistic discounts.\n4. Look for genuine contact information and company details.\n5. Be careful if it asks for unnecessary personal or banking information.\n6. Remember that HTTPS alone does not guarantee a website is genuine."
    },

    {
        question: "How do I create a strong password?",
        aliases: ["how do i create a strong password", "how to create strong password", "strong password tips", "what is a strong password"],
        answer: "A strong password should:\n\n1. Be long, preferably 12–16 characters or more.\n2. Use a mixture of letters, numbers and symbols.\n3. Be unique for every important account.\n4. Avoid names, birthdays and common words.\n5. Be stored in a trusted password manager if needed."
    },

    {
        question: "Why should I not use the same password everywhere?",
        aliases: ["why should i not use the same password everywhere", "same password for all accounts", "why use different passwords"],
        answer: "If one website is hacked and your password is exposed, criminals may try the same password on your other accounts. Using unique passwords reduces the risk of multiple accounts being compromised."
    },

    {
        question: "What is two-factor authentication?",
        aliases: ["what is two factor authentication", "what is 2fa", "meaning of two factor authentication", "what is two step verification"],
        answer: "Two-factor authentication (2FA) adds another security step when logging in. Apart from your password, it may require an authenticator-app code, security key or another verification method. It makes unauthorised access more difficult."
    },

    {
        question: "How often should I change my password?",
        aliases: ["how often should i change my password", "when should i change my password", "should i change passwords regularly"],
        answer: "You do not necessarily need to change a strong password on a fixed schedule if it is unique and secure. Change it immediately if you suspect it has been exposed, reused in a breached service or accessed by someone else."
    },

    {
        question: "What should I do if my account is hacked?",
        aliases: ["what should i do if my account is hacked", "my account is hacked", "how to recover hacked account", "someone hacked my account"],
        answer: "Take these steps:\n\n1. Use the official recovery process to regain access.\n2. Change your password immediately.\n3. Sign out of unknown devices and sessions.\n4. Enable two-factor authentication.\n5. Check recovery email addresses and phone numbers.\n6. Inform your contacts if suspicious messages were sent from your account."
    },

    {
        question: "How can I protect my Instagram account?",
        aliases: ["how can i protect my instagram account", "how to secure instagram account", "instagram account safety", "protect my instagram"],
        answer: "Protect your Instagram account by:\n\n1. Using a strong, unique password.\n2. Enabling two-factor authentication.\n3. Keeping your account private if appropriate.\n4. Avoiding suspicious links and messages.\n5. Never sharing login codes.\n6. Checking login activity and removing unknown devices.\n7. Using Instagram's official recovery tools if your account is compromised."
    },

    {
        question: "Is it safe to accept requests from strangers?",
        aliases: ["is it safe to accept requests from strangers", "should i accept friend requests from strangers", "accepting requests from unknown people", "s it safe to accept requests from strangers"],
        answer: "It is safer to avoid accepting requests from unknown people unless you can verify who they are. Fake profiles may be used for scams, harassment or collecting personal information. Check the profile carefully and do not share private information."
    },

    {
        question: "How can I protect my personal information on social media?",
        aliases: ["how can i protect my personal information on social media", "protect personal information on social media", "social media privacy tips", "how to protect my privacy online"],
        answer: "Follow these practices:\n\n1. Use privacy settings.\n2. Avoid posting your address, phone number or travel plans publicly.\n3. Accept requests only from people you know.\n4. Avoid sharing sensitive documents and personal photos.\n5. Use strong passwords and two-factor authentication.\n6. Review app permissions regularly."
    },

    {
        question: "How can I identify a fake social media profile?",
        aliases: ["how can i identify a fake social media profile", "how to identify fake profile", "fake instagram account signs", "how to recognise fake account"],
        answer: "Warning signs include recently created accounts, copied photos, very few genuine interactions, unusual usernames, suspicious links and requests for money or personal information. Verify the person through another trusted communication channel."
    },

    {
        question: "What is cyberbullying?",
        aliases: ["what is cyberbullying", "define cyberbullying", "meaning of cyberbullying"],
        answer: "Cyberbullying means using digital platforms such as social media, messaging apps or online games to threaten, harass, embarrass or repeatedly target another person."
    },

    {
        question: "What should I do if someone threatens me online?",
        aliases: ["what should i do if someone threatens me online", "someone is threatening me online", "online threats what to do", "someone is harassing me online"],
        answer: "Do not respond with threats. Save screenshots, messages, usernames and dates. Block and report the account. Tell a trusted person. If there is an immediate threat to your safety, contact local police or emergency services. You can also report cybercrime through https://cybercrime.gov.in/."
    },

    {
        question: "How can I report cyberbullying?",
        aliases: ["how can i report cyberbullying", "where to report cyberbullying", "report online harassment", "how to complain about cyberbullying"],
        answer: "You can report cyberbullying by:\n\n1. Saving screenshots and other evidence.\n2. Reporting the account or content on the platform.\n3. Blocking the person.\n4. Informing a trusted adult or authority if you are a student.\n5. Filing a complaint through https://cybercrime.gov.in/ or contacting local police when appropriate."
    },

    {
        question: "Why should I avoid sharing personal photos with strangers?",
        aliases: ["why should i avoid sharing personal photos with strangers", "sharing photos with strangers", "is it safe to send photos to strangers"],
        answer: "Personal photos can be copied, edited, misused or shared without your permission. Avoid sending private photos to strangers. Use privacy settings and report anyone who threatens or blackmails you."
    },

    {
        question: "What is an OTP scam?",
        aliases: ["what is an otp scam", "define otp scam", "meaning of otp fraud", "how does otp fraud happen"],
        answer: "An OTP scam occurs when criminals trick someone into sharing a one-time password. They may pretend to be bank staff, delivery agents or customer support. Never disclose an OTP to anyone or enter it on an untrusted website."
    },

    {
        question: "Why should I never share my OTP?",
        aliases: ["why should i never share my otp", "should i share my otp", "can i tell someone my otp", "why otp is confidential"],
        answer: "An OTP is used to verify your identity or authorise an action. Sharing it may allow someone to access an account or approve a transaction. Never share OTPs with callers, messages or people claiming to be bank officials."
    },

    {
        question: "Can bank officials ask for my ATM PIN?",
        aliases: ["can bank officials ask for my atm pin", "will bank ask for atm pin", "should i tell bank my atm pin", "can bank staff ask my pin"],
        answer: "No. Genuine bank officials should never ask you to disclose your ATM PIN, UPI PIN, password or OTP. If someone asks for these details, treat it as suspicious and contact your bank through its official channels."
    },

    {
        question: "What should I do if I receive an unknown banking OTP?",
        aliases: ["what should i do if i receive an unknown banking otp", "unknown bank otp received", "received otp without requesting", "why did i get an unknown otp"],
        answer: "Do not share or enter the OTP. Do not click links in related messages. Check your account using the official banking app or website. If you notice an unauthorised transaction or login attempt, contact your bank immediately and change affected credentials."
    },

    {
        question: "What is malware?",
        aliases: ["what is malware", "define malware", "meaning of malware"],
        answer: "Malware is harmful software designed to damage devices, steal information, spy on users or gain unauthorised access. Examples include viruses, spyware, ransomware and trojans."
    },

    {
        question: "What is a computer virus?",
        aliases: ["what is a computer virus", "define computer virus", "meaning of computer virus"],
        answer: "A computer virus is a type of malicious software that attaches itself to files or programs and can spread when they are run. It may damage files, slow down a device or steal information."
    },

    {
        question: "How can I protect my mobile phone from hackers?",
        aliases: ["how can i protect my mobile phone from hackers", "how to secure my phone", "protect mobile from hackers", "mobile phone security tips"],
        answer: "Protect your phone by:\n\n1. Installing system and app updates.\n2. Using a screen lock.\n3. Downloading apps from trusted app stores.\n4. Checking app permissions.\n5. Avoiding suspicious links and attachments.\n6. Using trusted security software where appropriate.\n7. Avoiding unknown charging or data devices."
    },

    {
        question: "Why should I avoid downloading apps from unknown websites?",
        aliases: ["why should i avoid downloading apps from unknown websites", "download apps from unknown websites", "is it safe to install apk from unknown sites", "unknown app download risks"],
        answer: "Apps from unknown websites may contain malware, spyware or hidden harmful code. They can steal personal information, access files or misuse permissions. Prefer official app stores and verify the developer before installing an app."
    },

    {
        question: "How can I identify a fake delivery message?",
        aliases: ["what should i do if i receive a fake delivery message", "how can i identify a fake delivery message", "fake parcel delivery sms", "fake courier message", "suspicious delivery message"],
        answer: "Be cautious if a message asks for an unexpected delivery fee, personal details or urgent action through a link. Check your order directly in the official shopping app or courier website. Do not use the message link or share OTPs and banking details."
    },

    {
        question: "Is cash on delivery safer than online payment?",
        aliases: ["is cash on delivery safer than online payment", "is cod safer than online payment", "s cash on delivery safer than online payment", "cash on delivery or online payment"],
        answer: "Cash on delivery can reduce the risk of paying a fake seller in advance, but it does not guarantee that the product is genuine or that the seller is trustworthy. Buy from reputable platforms, check seller reviews and follow the platform's return policy."
    },

    {
        question: "How can I identify a fake online discount?",
        aliases: ["how can i identify a fake online discount", "how to identify fake discounts", "fake online offers", "is this online discount genuine"],
        answer: "Be suspicious of extremely low prices, countdown pressure, unfamiliar websites, missing contact details and requests for direct bank transfers. Compare prices on trusted platforms and check seller reviews before purchasing."
    },

    {
        question: "What should I do if an online seller cheats me?",
        aliases: ["what should i do if an online seller cheats me", "online seller cheated me", "what if an online seller scams me", "fake seller online"],
        answer: "Save the order details, payment receipt, messages and seller information. Contact the platform's official support and your bank or payment provider if money was taken fraudulently. For cyber financial fraud in India, call 1930 and report at https://cybercrime.gov.in/."
    },

    {
        question: "What is a computer hacker?",
        aliases: ["what is a hacker", "what is computer hacker", "define hacker"],
        answer: "A hacker is someone who uses technical knowledge to access or test computer systems. Some hackers work ethically with permission to improve security, while malicious hackers attempt unauthorised access or theft."
    },

    {
        question: "What is a VPN?",
        aliases: ["what is a vpn", "define vpn", "meaning of vpn", "why is vpn used"],
        answer: "A VPN, or Virtual Private Network, creates an encrypted connection between your device and a VPN server. It can help protect data in transit and improve privacy on some networks. However, it does not make you completely anonymous or protect you from phishing and malware."
    },

    {
        question: "Is public Wi-Fi safe for online banking?",
        aliases: ["is public wi fi safe for online banking", "is public wifi safe for banking", "can i use banking on public wifi", "public wifi security"],
        answer: "Avoid accessing banking services over public Wi-Fi when possible. Use your mobile network or a trusted connection instead. Never ignore browser security warnings, and always use your bank's official app or website. A VPN does not eliminate every risk."
    },

    {
        question: "How can I protect my personal data?",
        aliases: ["how can i protect my personal data", "how to protect personal information", "protect my data online", "personal data safety tips"],
        answer: "Protect your personal data by:\n\n1. Sharing only necessary information.\n2. Using strong, unique passwords.\n3. Enabling two-factor authentication.\n4. Reviewing app permissions.\n5. Avoiding suspicious links.\n6. Keeping devices updated.\n7. Using privacy settings on websites and social media."
    },

    {
        question: "What is identity theft?",
        aliases: ["what is identity theft", "define identity theft", "meaning of identity theft"],
        answer: "Identity theft occurs when someone uses another person's personal information without permission, often to commit fraud, access accounts or impersonate that person. Protect your identity by keeping personal documents, passwords and banking details secure."
    },

    {
        question: "What is the cybercrime helpline number in India?",
        aliases: ["what is the cybercrime helpline number in india", "cybercrime helpline number", "cyber fraud helpline number india", "number to report cyber fraud", "what number to call for online fraud"],
        answer: "In India, call 1930 to report cyber financial fraud as quickly as possible. You can also submit a complaint through the official National Cyber Crime Reporting Portal: https://cybercrime.gov.in/. For immediate physical danger, contact local police or emergency services."
    },

    {
        question: "How can I report cybercrime in India?",
        aliases: ["how can i report cybercrime in india", "how to report cybercrime in india", "where can i report cybercrime", "report cyber crime online india"],
        answer: "To report cybercrime in India:\n\n1. Visit the official portal: https://cybercrime.gov.in/.\n2. Choose the appropriate complaint category.\n3. Provide accurate incident details.\n4. Upload relevant evidence.\n5. Save your acknowledgement number.\n\nFor cyber financial fraud, call 1930 immediately as well. Do not delay while collecting documents."
    },

    {
        question: "What should I do immediately after an online financial fraud?",
        aliases: ["what should i do immediately after an online financial fraud", "what to do after online financial fraud", "i lost money in online fraud", "online payment fraud what to do"],
        answer: "Act immediately:\n\n1. Call 1930 in India to report cyber financial fraud.\n2. Contact your bank or payment provider using official contact details.\n3. Ask them to secure your account and report the transaction.\n4. File a complaint at https://cybercrime.gov.in/.\n5. Save transaction IDs, messages, phone numbers and screenshots.\n6. Change compromised passwords and secure your accounts."
    },

    {
        question: "How can I report online financial fraud?",
        aliases: ["how can i report online financial fraud", "where to report online payment fraud", "report online money fraud", "how to complain about online banking fraud"],
        answer: "In India, call 1930 as soon as possible to report cyber financial fraud. Then submit a complaint at https://cybercrime.gov.in/. Also contact your bank or payment provider immediately. Keep your transaction reference number and other evidence ready."
    },

    {
        question: "What evidence should I collect before reporting cybercrime?",
        aliases: ["what evidence should i collect before reporting cybercrime", "evidence needed for cybercrime complaint", "what proof is needed for cyber fraud", "documents required for cybercrime report"],
        answer: "Collect whatever is safely available:\n\n1. Screenshots of suspicious messages and conversations.\n2. Transaction IDs and payment receipts.\n3. Relevant phone numbers, email addresses and website links.\n4. Dates and approximate times of the incident.\n5. Account or order details related to the complaint.\n\nDo not delete original messages. Never delay an urgent financial fraud report just to collect every document."
    },

    {
        question: "What are the top five rules for staying safe online?",
        aliases: ["what are the top five rules for staying safe online", "five rules of internet safety", "top 5 cybersecurity tips", "five online safety rules"],
        answer: "Remember these five important rules:\n\n1. Never share OTPs, PINs or passwords.\n2. Use strong and unique passwords.\n3. Avoid suspicious links and unknown downloads.\n4. Enable two-factor authentication and update your devices.\n5. Verify websites, payment requests and people before trusting them.\n\nThink before you click!"
    }

];


/* ==========================================
   TEXT NORMALISATION
   Helps recognise punctuation and small
   formatting differences.
   ========================================== */

function normalizeText(text) {
    return text
        .toLowerCase()
        .replace(/&nbsp;|&#160;/g, " ")
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}


/* ==========================================
   FIND THE BEST MATCH
   First checks known phrases.
   Then checks similarity between words.
   ========================================== */

function getAnswer(userQuestion) {
    const query = normalizeText(userQuestion);

    if (!query) {
        return "Please type a question about cybersecurity so I can help you.";
    }

    // First: exact or phrase match
    for (const faq of faqs) {
        for (const alias of faq.aliases) {
            const normalizedAlias = normalizeText(alias);

            if (
                query === normalizedAlias ||
                (
                    normalizedAlias.length >= 12 &&
                    query.includes(normalizedAlias)
                )
            ) {
                return faq.answer;
            }
        }
    }

    // Second: word similarity for small variations
    const ignoredWords = new Set([
        "what", "is", "are", "the", "a", "an", "how",
        "can", "i", "do", "to", "my", "me", "should",
        "would", "could", "please", "tell", "about",
        "in", "on", "for", "of", "and", "if", "it"
    ]);

    const queryWords = query
        .split(" ")
        .filter(word => word.length > 1 && !ignoredWords.has(word));

    let bestFaq = null;
    let bestScore = 0;

    for (const faq of faqs) {
        for (const alias of faq.aliases) {
            const aliasWords = normalizeText(alias)
                .split(" ")
                .filter(word => word.length > 1 && !ignoredWords.has(word));

            if (aliasWords.length === 0) continue;

            const matchedWords = aliasWords.filter(word =>
                queryWords.includes(word)
            );

            const score = matchedWords.length / aliasWords.length;

            if (score > bestScore) {
                bestScore = score;
                bestFaq = faq;
            }
        }
    }

    if (bestFaq && bestScore >= 0.65) {
        return bestFaq.answer;
    }

    // No matching answer
    return "I am sorry, I could not find an exact answer to that question yet. 🤔\n\nTry asking me about:\n\n• UPI and payment fraud\n• Phishing and fake links\n• Password and OTP safety\n• Social media security\n• Online shopping scams\n• Cyberbullying\n• Malware and device security\n• Cybercrime reporting in India\n\nYou can also rephrase your question using simpler words.";
}


/* ==========================================
   DISPLAY CHAT MESSAGES
   Uses textContent for safer text rendering.
   ========================================== */

function addMessage(sender, text, save = true) {
    const message = document.createElement("div");
    message.className = sender === "user"
        ? "message user"
        : "message bot";

    message.dataset.sender = sender;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = sender === "user" ? "👤" : "🛡️";

    const content = document.createElement("div");
    content.className = "message-content";
    content.textContent = text;

    message.appendChild(avatar);
    message.appendChild(content);

    chatMessages.appendChild(message);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    if (save) {
        saveHistory();
    }

    return message;
}


/* ==========================================
   SAVE CHAT HISTORY
   ========================================== */

function saveHistory() {
    const messages = [];

    document.querySelectorAll("#chatMessages .message[data-sender]")
        .forEach(message => {
            const content = message.querySelector(".message-content");

            if (content) {
                messages.push({
                    sender: message.dataset.sender,
                    text: content.textContent
                });
            }
        });

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (error) {
        console.warn("Could not save chat history:", error);
    }
}


/* ==========================================
   LOAD CHAT HISTORY
   ========================================== */

function loadHistory() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) return;

        const messages = JSON.parse(saved);

        if (!Array.isArray(messages) || messages.length === 0) {
            return;
        }

        chatMessages.innerHTML = "";

        messages.forEach(message => {
            if (
                message &&
                ["user", "bot"].includes(message.sender) &&
                typeof message.text === "string"
            ) {
                addMessage(message.sender, message.text, false);
            }
        });

    } catch (error) {
        console.warn("Could not load chat history:", error);
        localStorage.removeItem(STORAGE_KEY);
    }
}


/* ==========================================
   TYPING INDICATOR
   ========================================== */

function showTyping() {
    const typing = document.createElement("div");
    typing.className = "message bot";
    typing.id = "typingIndicator";

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = "🛡️";

    const content = document.createElement("div");
    content.className = "message-content typing";

    for (let i = 0; i < 3; i++) {
        const dot = document.createElement("span");
        content.appendChild(dot);
    }

    typing.appendChild(avatar);
    typing.appendChild(content);

    chatMessages.appendChild(typing);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}


function removeTyping() {
    const typing = document.getElementById("typingIndicator");

    if (typing) {
        typing.remove();
    }
}


/* ==========================================
   SEND MESSAGE
   ========================================== */

let isReplying = false;

function sendMessage(question) {
    const cleanQuestion = question.trim();

    if (!cleanQuestion || isReplying) return;

    isReplying = true;

    addMessage("user", cleanQuestion);

    userInput.value = "";
    userInput.focus();

    showTyping();

    // Short delay to show typing animation
    setTimeout(() => {
        removeTyping();

        const answer = getAnswer(cleanQuestion);

        addMessage("bot", answer);

        isReplying = false;
    }, 650);
}


/* ==========================================
   FORM SUBMISSION
   ========================================== */

chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    sendMessage(userInput.value);
});


/* ==========================================
   QUICK QUESTION BUTTONS
   ========================================== */

document.querySelectorAll(".suggestion").forEach(button => {
    button.addEventListener("click", function() {
        sendMessage(this.textContent);
    });
});


/* ==========================================
   CLEAR CHAT
   ========================================== */

clearBtn.addEventListener("click", function() {
    if (isReplying) return;

    chatMessages.innerHTML = "";

    localStorage.removeItem(STORAGE_KEY);

    addMessage(
        "bot",
        "Hello! Welcome back to ScamShield. 👋\n\nI am your cyber safety assistant. Ask me about online scams, UPI fraud, phishing, passwords, privacy and cybercrime reporting. How can I help you?"
    );
});


/* ==========================================
   START CHATBOT
   ========================================== */

loadHistory();

console.log("ScamShield chatbot loaded successfully.");
console.log("Available question categories: Cybersecurity, UPI, Phishing, Passwords, Social Media, Shopping, Cyberbullying, OTP, Banking, Malware and Cybercrime Reporting.");
console.log("Total FAQ entries:", faqs.length);
