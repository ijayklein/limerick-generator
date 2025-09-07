# 🎭 Limerick Generator

A creative web application that transforms any three words into delightful poetry! Generate both funny and sad limericks with beautiful animations and a modern interface.

## 🌐 Live Demo

**Try it now**: [https://ijayklein.github.io/limerick-generator/](https://ijayklein.github.io/limerick-generator/)

## ✨ Features

- **Three Word Input**: Enter any three words to inspire your limericks
- **Dual Mood Generation**: Creates both funny 😄 and sad 😢 limericks from the same words
- **Creative Word Adaptation**: Intelligently modifies words with suffixes, adjectives, and descriptive phrases
- **Multiple Templates**: 5 funny and 5 sad limerick patterns for variety
- **Modern UI**: Responsive design with smooth animations and loading states
- **Mobile Friendly**: Works perfectly on all device sizes

## 🚀 Quick Start

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd limerick-generator
   ```

2. Open `index.html` in your web browser

3. Enter three words and click "Generate Limericks"

4. Enjoy your personalized poetry!

## 🎯 How It Works

1. **Input Validation**: Ensures all three words are provided
2. **Word Processing**: Creatively adapts words based on mood context
3. **Template Selection**: Randomly selects from mood-appropriate limerick templates
4. **Generation**: Substitutes words into templates with creative variations
5. **Display**: Shows results with smooth animations and proper formatting

## 📝 Example

**Input Words**: cat, moon, dance

**Funny Output**:
```
There once was a cat from France,
Who mooned all over the place,
It danced with glee,
For all to see,
And won the most ridiculous race!
```

**Sad Output**:
```
A lonely cat sat in the rain,
Its moon filled with sorrow and pain,
It danced in vain,
Again and again,
But joy would not come back again.
```

## 🛠️ Technical Details

- **Pure JavaScript**: No external dependencies
- **CSS Grid & Flexbox**: Modern responsive layout
- **CSS Animations**: Smooth transitions and loading states
- **Event-Driven**: Real-time input validation and generation
- **Mobile-First**: Responsive design principles

## 📁 Project Structure

```
limerick-generator/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling and animations
├── script.js           # Limerick generation logic
├── README.md           # This file
└── .gitignore         # Git ignore patterns
```

## 🎨 Customization

### Adding New Templates

Edit the `funnyTemplates` or `sadTemplates` arrays in `script.js`:

```javascript
this.funnyTemplates = [
    "Your new limerick template with {word1}, {word2}, and {word3}...",
    // ... existing templates
];
```

### Modifying Word Adaptations

Update the `adaptWord()` method to change how words are creatively modified:

```javascript
adaptWord(word, mood) {
    // Add your custom word transformation logic
}
```

### Styling Changes

Modify `styles.css` to customize colors, animations, and layout.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

## 🎉 Acknowledgments

- Inspired by the classic limerick poetry form
- Built with modern web technologies
- Designed for creativity and fun!

---

**Made with ❤️ for poetry lovers and word enthusiasts**
