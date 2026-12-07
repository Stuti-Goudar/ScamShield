
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const clearBtn = document.getElementById("clearBtn");

const STORAGE_KEY = "scamshield_chat_history";

const faqs = [
  // GENERAL CYBERSECURITY
  {
    keywords: ["what is cybercrime", "define cybercrime", "meaning of cybercrime"],
    answer: "Cybercrime refers to illegal activities performed using computers, mobile devices or the internet. Examples include hacking, identity theft, online fraud and phishing."
  },
  {
    keywords: ["what is cybersecurity", "define cybersecurity", "meaning of cybersecurity"],
    answer: "Cybersecurity is the practice of protecting computers, networks, applications and personal information from digital attacks and unauthorized access."
  },
  {
    keywords: ["why is cybersecurity important", "importance of cybersecurity"],
    answer: "Cybersecurity protects your personal information, bank accounts, digital identity and devices. It also helps prevent financial losses and data theft."
  },
  {
    keywords: ["what is hacking", "meaning of hacking", "define hacking"],
    answer: "Hacking means identifying or exploiting weaknesses in computer systems. Unauthorized hacking is illegal. Ethical hacking is performed with proper permission to improve security."
  },
  {
    keywords: ["what is identity theft", "identity theft meaning"],
    answer: "Identity theft occurs when someone uses your personal information, such as your name, identity documents or banking details, without your permission."
  },

  // UPI AND PAYMENT FRAUD
  {
    keywords: ["what is upi fraud", "upi fraud meaning", "explain upi scam"],
    answer: "UPI fraud happens when criminals trick people into sending money or revealing payment credentials through fake payment requests, QR codes, impersonation or fraudulent links. Never share your UPI PIN."
  },
  {
    keywords: ["fake payment screenshot", "fake payment receipt", "identify fake payment"],
    answer: "A screenshot is not proof of payment. Always verify the transaction in your own bank or UPI app and check whether the money was actually credited."
  },
  {
    keywords: ["money deducted", "money stolen from bank", "unauthorized money transfer", "money disappeared from account"],
    answer: "Immediately contact your bank using its official customer-care number. Block affected payment methods if needed, report financial cyber fraud by calling 1930 in India, and submit a complaint at cybercrime.gov.in. Keep transaction details and complaint records."
  },
  {
    keywords: ["payment request scam", "collect request", "unknown upi request"],
    answer: "A UPI collect request asks you to approve a payment. Never approve an unexpected request. Read the payment screen carefully. You do not need to enter your UPI PIN to receive money."
  },
  {
    keywords: ["qr code scam", "scanning qr code fraud", "fake qr code"],
    answer: "Scammers may use QR codes to trick people into making payments. Scanning a code alone does not normally transfer money, but approving a payment and entering your PIN can. Check the recipient and amount before approving."
  },
  {
    keywords: ["is upi pin safe to share", "share upi pin", "upi pin safety"],
    answer: "Never share your UPI PIN with anyone. Your PIN is confidential and should only be entered inside your trusted UPI application when you intentionally authorize a payment."
  },

  // PHISHING AND EMAIL SCAMS
  {
    keywords: ["what is phishing", "define phishing", "phishing meaning"],
    answer: "Phishing is a cyberattack in which criminals send fake emails, messages or websites to steal sensitive information such as passwords, OTPs and banking details."
  },
  {
    keywords: ["identify fake email", "fake email signs", "suspicious email"],
    answer: "Look for unusual sender addresses, spelling mistakes, urgent threats, unexpected attachments and suspicious links. Never share passwords or OTPs through email."
  },
  {
    keywords: ["suspicious link", "check fake link", "dangerous website link"],
    answer: "Do not open suspicious links. Check the domain carefully, avoid shortened links from unknown people, and never enter your banking credentials on an unverified website."
  },
  {
    keywords: ["what is smishing", "smishing meaning", "sms phishing"],
    answer: "Smishing is phishing through SMS messages. Criminals may send fake delivery updates, bank alerts or prize messages containing harmful links."
  },
  {
    keywords: ["what is vishing", "vishing meaning", "voice phishing"],
    answer: "Vishing is voice-based phishing. Fraudsters call pretending to be bank employees, government officials or customer-care representatives to steal confidential information."
  },
  {
    keywords: ["what is email spoofing", "email spoofing meaning"],
    answer: "Email spoofing is when a sender falsifies email information to make a message appear to come from a trusted person or organization. Verify important requests independently."
  },

  // PASSWORD SECURITY
  {
    keywords: ["strong password", "create secure password", "password tips"],
    answer: "Use a long, unique password or passphrase. Combine different words or use a password manager to generate strong passwords. Avoid names, birthdays and predictable patterns."
  },
  {
    keywords: ["reuse passwords", "same password everywhere", "password reuse"],
    answer: "Avoid using the same password on multiple websites. If one account is compromised, criminals may try the same password on your other accounts."
  },
  {
    keywords: ["what is two factor authentication", "what is 2fa", "two step verification"],
    answer: "Two-factor authentication adds another security step beyond your password, such as an authenticator code or security key. Enable it on important accounts."
  },
  {
    keywords: ["what is password manager", "password manager meaning"],
    answer: "A password manager securely stores your passwords and can generate unique passwords for different accounts. Protect it with a strong master password and two-factor authentication."
  },
  {
    keywords: ["forgot password", "lost my password", "reset password safely"],
    answer: "Use the official website or app to reset your password. Verify the website address, secure your recovery email and never share reset codes with anyone."
  },

  // SOCIAL MEDIA SAFETY
  {
    keywords: ["protect instagram account", "instagram security", "secure social media account"],
    answer: "Use a unique password, enable two-factor authentication, review logged-in devices, make your profile private if appropriate and avoid suspicious links and messages."
  },
  {
    keywords: ["social engineering", "what is social engineering"],
    answer: "Social engineering is a technique where criminals manipulate people into revealing information or performing unsafe actions. Be cautious of urgency, fear and unexpected requests."
  },
  {
    keywords: ["fake social media profile", "fake account", "impersonation account"],
    answer: "Check account history, profile details and suspicious messages. Verify the person's identity through another trusted channel. Report impersonation to the platform."
  },
  {
    keywords: ["social media privacy", "protect personal information online"],
    answer: "Limit personal details on public profiles, review privacy settings, avoid posting sensitive documents and think carefully before sharing photos or personal information."
  },
  {
    keywords: ["location sharing safety", "share live location safely"],
    answer: "Share your live location only with trusted people when necessary. Review app permissions and disable unnecessary location access."
  },

  // ONLINE SHOPPING SCAMS
  {
    keywords: ["fake shopping website", "identify fake shopping site"],
    answer: "Check the website address, company information, return policy and independent reviews. Be suspicious of unrealistic discounts, spelling errors and requests for unusual payment methods."
  },
  {
    keywords: ["online shopping scam", "shopping fraud", "online purchase fraud"],
    answer: "Online shopping scams involve fake stores, counterfeit products or sellers who take payment without delivering goods. Use reputable platforms and secure payment methods."
  },
  {
    keywords: ["refund scam", "fake refund message", "refund fraud"],
    answer: "A refund scam tricks people into sharing credentials or making a payment to receive money back. Contact the seller through the official platform. Never share your UPI PIN to receive a refund."
  },
  {
    keywords: ["fake job offer", "job scam", "work from home scam"],
    answer: "Be careful of jobs promising unusually high income for little work or demanding registration fees. Verify the company through official channels and never share banking credentials."
  },
  {
    keywords: ["investment scam", "fake investment", "guaranteed returns scam"],
    answer: "Investment scammers promise guaranteed or unrealistic profits. Verify the organization and its regulatory status, avoid pressure to invest quickly and never send money to unverified accounts."
  },

  // PRIVACY AND CYBERBULLYING
  {
    keywords: ["what is cyberbullying", "cyberbullying meaning"],
    answer: "Cyberbullying means repeatedly harassing, threatening, humiliating or targeting someone through digital platforms. Save evidence, block the offender and report the behavior."
  },
  {
    keywords: ["what is doxxing", "doxxing meaning"],
    answer: "Doxxing is the unauthorized publication of someone's private information, such as their address or phone number. Report the content and strengthen your privacy settings."
  },
  {
    keywords: ["protect my privacy online", "online privacy tips"],
    answer: "Share less personal information, use privacy settings, review app permissions, avoid unknown downloads and use secure passwords with two-factor authentication."
  },
  {
    keywords: ["what is data privacy", "data privacy meaning"],
    answer: "Data privacy concerns how personal information is collected, used, stored and shared. Read privacy notices and share information only with services you trust."
  },
  {
    keywords: ["lottery scam", "prize scam", "won a lottery message"],
    answer: "Lottery scams claim you have won a prize but ask for fees or sensitive details. Do not pay to claim an unexpected prize or share your OTP or bank information."
  },

  // BANKING AND OTP SAFETY
  {
    keywords: ["what is otp scam", "otp fraud", "one time password scam"],
    answer: "An OTP scam occurs when criminals trick victims into sharing a one-time password to access accounts or authorize transactions. Never disclose an OTP to anyone."
  },
  {
    keywords: ["why not share otp", "should i share otp", "otp safety"],
    answer: "An OTP is used to verify your identity or authorize an action. Sharing it may allow someone to access your account or approve a transaction. Keep it private."
  },
  {
    keywords: ["what is card skimming", "card skimming meaning"],
    answer: "Card skimming is the illegal copying of payment card information using hidden devices. Check payment terminals for unusual attachments and monitor your transactions."
  },
  {
    keywords: ["unauthorized bank transaction", "unknown bank transaction", "bank account fraud"],
    answer: "Contact your bank immediately using its official contact details, report the transaction, request necessary account or card protection and report suspected cyber fraud through 1930 in India."
  },
  {
    keywords: ["fake bank call", "bank impersonation call", "bank employee scam"],
    answer: "Fraudsters may pretend to be bank employees and ask for OTPs, PINs or remote access. Disconnect the call and contact your bank using its official number."
  },

  // MALWARE AND DEVICE SECURITY
  {
    keywords: ["what is malware", "malware meaning"],
    answer: "Malware is malicious software designed to harm devices, steal information or gain unauthorized access. Examples include viruses, spyware, ransomware and trojans."
  },
  {
    keywords: ["what is ransomware", "ransomware meaning"],
    answer: "Ransomware is malware that locks or encrypts files and demands payment. Maintain backups, update software and avoid suspicious attachments. Do not assume paying guarantees recovery."
  },
  {
    keywords: ["what is computer virus", "computer virus meaning"],
    answer: "A computer virus is malicious code that attaches to files or programs and can spread when they run. Use trusted security software and avoid unknown downloads."
  },
  {
    keywords: ["public wifi safety", "safe to use public wifi", "public wifi risks"],
    answer: "Avoid accessing sensitive accounts over untrusted public Wi-Fi. Use HTTPS websites, disable automatic connections and consider a reputable VPN. Never ignore certificate warnings."
  },
  {
    keywords: ["what is vpn", "vpn meaning", "virtual private network"],
    answer: "A VPN creates an encrypted connection between your device and a VPN service. It can improve privacy on some networks, but it does not make you completely anonymous or protect against every scam."
  },

  // DIGITAL SAFETY
  {
    keywords: ["what is data breach", "data breach meaning"],
    answer: "A data breach occurs when private or confidential information is accessed, disclosed or stolen without authorization. Change affected passwords and enable two-factor authentication."
  },
  {
    keywords: ["why backup data", "data backup importance", "how to backup data"],
    answer: "Backups protect important files from accidental deletion, device damage and ransomware. Keep multiple copies, including one separate from your main device."
  },
  {
    keywords: ["why update software", "software updates importance", "update phone security"],
    answer: "Software updates often fix security vulnerabilities. Keep your operating system, browser and applications updated to reduce the risk of attacks."
  },
  {
    keywords: ["what is antivirus", "antivirus software meaning"],
    answer: "Antivirus software helps detect, block and remove many forms of malicious software. Use a reputable security product and keep it updated."
  },
  {
    keywords: ["what is encryption", "encryption meaning"],
    answer: "Encryption converts readable information into coded data so that only authorized parties with the correct key can read it. It helps protect sensitive information."
  },

  // CYBERCRIME REPORTING
  {
    keywords: ["report cybercrime", "how to report cybercrime", "cybercrime complaint india"],
    answer: "In India, report cybercrime through the official portal https://cybercrime.gov.in. For suspected financial cyber fraud, call the national helpline 1930 as soon as possible. Also inform your bank."
  },
  {
    keywords: ["1930 cybercrime number", "what is 1930", "cyber fraud helpline"],
    answer: "1930 is India's national helpline for reporting financial cyber fraud. If money has been lost, call immediately and then complete the complaint on https://cybercrime.gov.in."
  },
  {
    keywords: ["cybercrime portal", "cybercrime.gov.in", "national cyber crime reporting"],
    answer: "The Government of India's National Cyber Crime Reporting Portal is https://cybercrime.gov.in. It allows people to submit complaints about cybercrime. Use the official website only."
  },
  {
    keywords: ["evidence of cybercrime", "save cyber fraud evidence", "what evidence to keep"],
    answer: "Save screenshots, suspicious messages, email details, phone numbers, transaction IDs, dates and complaint references. Do not delete important evidence. Never forward harmful links to others."
  },
  {
    keywords: ["lost phone", "stolen mobile phone", "phone stolen security"],
    answer: "Use your phone's official device-finding service to lock or erase it if appropriate. Contact your mobile operator to block the SIM, secure important accounts and inform your bank if payment apps may be at risk."
  },
  {
    keywords: ["what is sim swap fraud", "sim swap scam", "duplicate sim fraud"],
    answer: "SIM swap fraud occurs when a criminal fraudulently obtains control of your phone number through a replacement SIM. Contact your mobile operator immediately if your SIM unexpectedly loses service and secure your accounts."
  },
  {
    keywords: ["protect children online", "child internet safety", "online safety for kids"],
    answer: "Teach children not to share personal details, passwords or location with strangers. Use age-appropriate privacy settings, parental supervision and open communication about online risks."
  }
];

// Display messages safely
function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className = "message " + sender;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  message.appendChild(bubble);
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Save conversation
function saveHistory() {
  const history = [];

  chatMessages.querySelectorAll(".message").forEach(message => {
    const bubble = message.querySelector(".bubble");
    if (bubble) {
      history.push({
        sender: message.classList.contains("user") ? "user" : "bot",
        text: bubble.textContent
      });
    }
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

// Load conversation
function loadHistory() {
  try {
    const history = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    if (Array.isArray(history)) {
      history.forEach(item => {
        if (item && typeof item.text === "string" &&
            ["user", "bot"].includes(item.sender)) {
          addMessage(item.text, item.sender);
        }
      });
    }

    if (chatMessages.children.length === 0) {
      showWelcome();
    }
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
    showWelcome();
  }
}

function showWelcome() {
  addMessage(
    "Hello! 👋 Welcome to ScamShield!\n\nI'm your Cyber Safety Assistant. Ask me about UPI fraud, phishing, passwords, online scams or cybercrime reporting.\n\nHow can I help you stay safe today? 🛡️",
    "bot"
  );
}

// Find the best matching answer
function getAnswer(question) {
  const query = question.toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  let bestMatch = null;
  let bestScore = 0;

  for (const faq of faqs) {
    let score = 0;

    for (const keyword of faq.keywords) {
      const phrase = keyword.toLowerCase();

      if (query.includes(phrase)) {
        score = Math.max(score, phrase.split(" ").length * 3 + phrase.length / 20);
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = faq;
    }
  }

  if (bestMatch && bestScore >= 3) {
    return bestMatch.answer;
  }

  return "I'm sorry, I couldn't find an exact answer to that question yet. 🤔\n\nTry asking about:\n• UPI and payment fraud\n• Phishing and fake emails\n• Password security\n• Social media safety\n• Online shopping scams\n• Cybercrime reporting\n\nYou can also try using different words to ask your question.";
}

// Typing animation
function showTyping() {
  const typing = document.createElement("div");
  typing.className = "message bot";
  typing.id = "typingIndicator";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = "ScamShield is typing...";

  typing.appendChild(bubble);
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage(text) {
  const question = text.trim();
  if (!question) return;

  addMessage(question, "user");
  saveHistory();

  userInput.value = "";
  userInput.focus();

  showTyping();

  setTimeout(() => {
    const typing = document.getElementById("typingIndicator");
    if (typing) typing.remove();

    addMessage(getAnswer(question), "bot");
    saveHistory();
  }, 650);
}

// Send button
chatForm.addEventListener("submit", function(event) {
  event.preventDefault();
  sendMessage(userInput.value);
});

// Quick question buttons
document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    sendMessage(button.textContent);
  });
});

// Clear conversation
clearBtn.addEventListener("click", function() {
  chatMessages.innerHTML = "";
  localStorage.removeItem(STORAGE_KEY);
  showWelcome();
  saveHistory();
});

// Start chatbot
loadHistory();

console.log("ScamShield started successfully!");
console.log("Total questions available:", faqs.length);
