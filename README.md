# 💉 GLP-1 RA Reference Platform

A comprehensive, multi-page clinical reference website for GLP-1 receptor agonist medications, providing healthcare professionals and patients with evidence-based information, interactive tools, and clinical decision support.

## 🌟 Features

### For Healthcare Professionals
- **Drug Database**: Complete profiles of 7 approved GLP-1 RAs plus pipeline agents
- **Comparison Tools**: Side-by-side drug comparison matrix
- **Clinical Decision Support**: Scenario-based drug selection tool
- **Dosing Calculators**: Interactive titration schedules
- **Safety Database**: Comprehensive adverse event information
- **Research Library**: Key clinical trials and publications
- **AI Consultant**: Gemini-powered clinical Q&A (API key required)

### For Patients
- **Patient Education**: Clear, jargon-free medication guides
- **Diet & Lifestyle Tips**: Managing side effects
- **Injection Guides**: Step-by-step instructions
- **Cost Calculator**: Insurance and out-of-pocket estimator
- **BMI Calculator**: Eligibility checker
- **FAQ Section**: Top 10 patient questions answered

## 🚀 Live Demo

[View Live Site](#) *(Add your GitHub Pages or hosting URL here)*

## 📸 Screenshots

*(Optional: Add screenshots of your website here)*

## 🛠️ Technologies Used

- **HTML5**: Semantic, accessible markup
- **CSS3**: Modern styling with Tailwind CSS
- **JavaScript**: Interactive features and calculators
- **Tailwind CSS**: Utility-first CSS framework (via CDN)
- **Google Gemini API**: AI-powered clinical consultant (optional)

## 📁 Project Structure

```
glp1-website/
├── css/
│   └── styles.css          # Custom styles
├── js/
│   └── shared.js           # Core functionality and data
├── images/                 # Image assets (if any)
├── index.html              # Home page
├── drugs.html              # Drug database
├── clinical-tools.html     # Clinical decision tools
├── calculators.html        # Interactive calculators
├── research.html           # Research library & AI
├── patients.html           # Patient resources
└── README.md              # This file
```

## 🔧 Installation & Setup

### Option 1: View Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR-USERNAME/glp1-website.git
   ```

2. **Navigate to the folder:**
   ```bash
   cd glp1-website
   ```

3. **Open in browser:**
   - Double-click `index.html`
   - OR right-click → Open with → Your Browser

### Option 2: GitHub Pages

1. Go to your repository settings
2. Scroll to "Pages" section
3. Select branch: `main`
4. Click "Save"
5. Your site will be live at: `https://YOUR-USERNAME.github.io/glp1-website/`

## ⚙️ Configuration

### Enable AI Consultant (Optional)

1. Get a free API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

2. Open `js/shared.js`

3. Find line ~1058:
   ```javascript
   const apiKey = "";
   ```

4. Add your key:
   ```javascript
   const apiKey = "YOUR_GEMINI_API_KEY_HERE";
   ```

5. Save and refresh your browser

## 📊 Drug Database

The platform includes comprehensive data on:

| Drug | Type | Indication | Status |
|------|------|------------|--------|
| Semaglutide | GLP-1 RA | T2D, Obesity, CV | Approved |
| Tirzepatide | Dual Agonist | T2D, Obesity | Approved |
| Liraglutide | GLP-1 RA | T2D, Obesity | Approved |
| Dulaglutide | GLP-1 RA | T2D, CV | Approved |
| Exenatide | GLP-1 RA | T2D | Approved |
| Lixisenatide | GLP-1 RA | T2D | Approved |
| Retatrutide | Triple Agonist | T2D, Obesity | Phase III |

## ✨ Key Features Explained

### 🩺 Clinical Scenario Selector
Filter medications based on:
- Treatment goals (weight loss, A1C reduction, CV protection)
- Patient comorbidities (CV disease, renal/hepatic impairment)
- GI tolerance level

### 🧮 Interactive Calculators
- **BMI Calculator**: With automatic eligibility checking
- **Weight Loss Tracker**: Calculate % TWL and % EWL
- **Dosing Guide**: Week-by-week titration schedules
- **Cost Predictor**: Estimate patient out-of-pocket costs

### 🤖 AI Clinical Consultant
Powered by Google Gemini with grounded search:
- Ask complex clinical questions
- Get evidence-based answers
- Includes source citations
- Real-time medical literature search

## 🎨 Customization

### Change Colors

Edit `css/styles.css` to customize:
```css
/* Example: Change navigation color */
nav {
    background: linear-gradient(to right, #YOUR-COLOR-1, #YOUR-COLOR-2);
}
```

### Add New Drugs

Edit `js/shared.js` and add to the `drugData` array following the existing structure.

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 🐛 Known Issues

- AI Consultant requires API key to function
- Some features require JavaScript enabled
- Tables scroll horizontally on mobile (by design)

## 📝 To-Do / Future Enhancements

- [ ] Add more pipeline drugs as they enter trials
- [ ] Implement user authentication
- [ ] Add printable patient handouts
- [ ] Create drug interaction checker
- [ ] Add multi-language support
- [ ] Integrate with medical databases

## 🤝 Contributing

Contributions are welcome! If you'd like to improve this project:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## ⚠️ Disclaimer

This platform provides **educational information only** and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare providers for medical decisions.

The drug information is based on publicly available clinical trial data and FDA-approved prescribing information as of January 2025.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)
- Email: your.email@example.com *(optional)*

## 🙏 Acknowledgments

- Clinical trial data from NEJM, Lancet, JAMA
- Powered by Tailwind CSS
- AI functionality via Google Gemini
- Built with assistance from Claude AI

## 📞 Support

If you encounter issues:
1. Check the [Issues](https://github.com/YOUR-USERNAME/glp1-website/issues) page
2. Open a new issue with detailed description
3. Include browser/device information

---

**Last Updated:** January 2025

**Version:** 1.0.0

⭐ **Star this repository if you find it useful!**
