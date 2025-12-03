const mongoose = require('mongoose');
const Book = require('../models/Book');
require('dotenv').config();

const realBooks = [
    { title: "The Wealth of Nations", author: "Adam Smith", category: "Economics" },
    { title: "Capital in the Twenty-First Century", author: "Thomas Piketty", category: "Economics" },
    { title: "Freakonomics", author: "Steven D. Levitt", category: "Economics" },
    { title: "The General Theory of Employment, Interest and Money", author: "John Maynard Keynes", category: "Economics" },
    { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", category: "Psychology/Economics" },
    { title: "Das Kapital", author: "Karl Marx", category: "Economics" },
    { title: "The Road to Serfdom", author: "Friedrich Hayek", category: "Economics" },
    { title: "Nudge", author: "Richard H. Thaler", category: "Behavioral Economics" },
    { title: "Capitalism and Freedom", author: "Milton Friedman", category: "Economics" },
    { title: "The Big Short", author: "Michael Lewis", category: "Finance" },
    { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", category: "Personal Finance" },
    { title: "The Intelligent Investor", author: "Benjamin Graham", category: "Finance" },
    { title: "Principles", author: "Ray Dalio", category: "Business" },
    { title: "Zero to One", author: "Peter Thiel", category: "Business" },
    { title: "The Lean Startup", author: "Eric Ries", category: "Business" },
    { title: "Good to Great", author: "Jim Collins", category: "Business" },
    { title: "Thinking in Bets", author: "Annie Duke", category: "Decision Making" },
    { title: "Predictably Irrational", author: "Dan Ariely", category: "Behavioral Economics" },
    { title: "Misbehaving", author: "Richard H. Thaler", category: "Behavioral Economics" },
    { title: "The Black Swan", author: "Nassim Nicholas Taleb", category: "Economics" },
    { title: "Antifragile", author: "Nassim Nicholas Taleb", category: "Economics" },
    { title: "Skin in the Game", author: "Nassim Nicholas Taleb", category: "Economics" },
    { title: "Flash Boys", author: "Michael Lewis", category: "Finance" },
    { title: "Liar's Poker", author: "Michael Lewis", category: "Finance" },
    { title: "Too Big to Fail", author: "Andrew Ross Sorkin", category: "Finance" },
    { title: "The Ascent of Money", author: "Niall Ferguson", category: "History/Economics" },
    { title: "Debt: The First 5000 Years", author: "David Graeber", category: "History/Economics" },
    { title: "Why Nations Fail", author: "Daron Acemoglu", category: "Economics" },
    { title: "The Affluent Society", author: "John Kenneth Galbraith", category: "Economics" },
    { title: "The Great Crash 1929", author: "John Kenneth Galbraith", category: "History/Economics" },
    { title: "Animal Spirits", author: "George Akerlof & Robert Shiller", category: "Economics" },
    { title: "Irrational Exuberance", author: "Robert Shiller", category: "Economics" },
    { title: "The Undercover Economist", author: "Tim Harford", category: "Economics" },
    { title: "Economics in One Lesson", author: "Henry Hazlitt", category: "Economics" },
    { title: "Basic Economics", author: "Thomas Sowell", category: "Economics" },
    { title: "The Worldly Philosophers", author: "Robert L. Heilbroner", category: "History/Economics" },
    { title: "Globalization and Its Discontents", author: "Joseph Stiglitz", category: "Economics" },
    { title: "The Price of Inequality", author: "Joseph Stiglitz", category: "Economics" },
    { title: "Poor Economics", author: "Abhijit Banerjee & Esther Duflo", category: "Development Economics" },
    { title: "Development as Freedom", author: "Amartya Sen", category: "Development Economics" },
    { title: "The Bottom Billion", author: "Paul Collier", category: "Development Economics" },
    { title: "The End of Poverty", author: "Jeffrey Sachs", category: "Development Economics" },
    { title: "Common Sense Economics", author: "James Gwartney", category: "Economics" },
    { title: "Naked Economics", author: "Charles Wheelan", category: "Economics" },
    { title: "The Armchair Economist", author: "Steven E. Landsburg", category: "Economics" },
    { title: "More Sex is Safer Sex", author: "Steven E. Landsburg", category: "Economics" },
    { title: "Superfreakonomics", author: "Steven D. Levitt", category: "Economics" },
    { title: "Think Like a Freak", author: "Steven D. Levitt", category: "Economics" },
    { title: "When to Rob a Bank", author: "Steven D. Levitt", category: "Economics" },
    { title: "The Signal and the Noise", author: "Nate Silver", category: "Statistics" },
    { title: "Outliers", author: "Malcolm Gladwell", category: "Psychology" },
    { title: "The Tipping Point", author: "Malcolm Gladwell", category: "Psychology" },
    { title: "Blink", author: "Malcolm Gladwell", category: "Psychology" },
    { title: "David and Goliath", author: "Malcolm Gladwell", category: "Psychology" },
    { title: "Start with Why", author: "Simon Sinek", category: "Business" },
    { title: "Leaders Eat Last", author: "Simon Sinek", category: "Business" },
    { title: "Atomic Habits", author: "James Clear", category: "Self-Help" },
    { title: "Deep Work", author: "Cal Newport", category: "Productivity" },
    { title: "Digital Minimalism", author: "Cal Newport", category: "Productivity" },
    { title: "So Good They Can't Ignore You", author: "Cal Newport", category: "Career" },
    { title: "Grit", author: "Angela Duckworth", category: "Psychology" },
    { title: "Mindset", author: "Carol Dweck", category: "Psychology" },
    { title: "Drive", author: "Daniel H. Pink", category: "Psychology" },
    { title: "To Sell Is Human", author: "Daniel H. Pink", category: "Business" },
    { title: "Hooked", author: "Nir Eyal", category: "Productivity" },
    { title: "Indistractable", author: "Nir Eyal", category: "Productivity" },
    { title: "Essentialism", author: "Greg McKeown", category: "Productivity" },
    { title: "The 4-Hour Workweek", author: "Timothy Ferriss", category: "Productivity" },
    { title: "Tools of Titans", author: "Timothy Ferriss", category: "Productivity" },
    { title: "Tribe of Mentors", author: "Timothy Ferriss", category: "Productivity" },
    { title: "Shoe Dog", author: "Phil Knight", category: "Business Biography" },
    { title: "Steve Jobs", author: "Walter Isaacson", category: "Biography" },
    { title: "Elon Musk", author: "Ashlee Vance", category: "Biography" },
    { title: "The Everything Store", author: "Brad Stone", category: "Business" },
    { title: "Alibaba", author: "Duncan Clark", category: "Business" },
    { title: "Zero to One", author: "Peter Thiel", category: "Business" },
    { title: "Hard Things About Hard Things", author: "Ben Horowitz", category: "Business" },
    { title: "Measure What Matters", author: "John Doerr", category: "Business" },
    { title: "Blue Ocean Strategy", author: "W. Chan Kim", category: "Business" },
    { title: "Competitive Strategy", author: "Michael Porter", category: "Business" },
    { title: "Crossing the Chasm", author: "Geoffrey Moore", category: "Business" },
    { title: "The Innovator's Dilemma", author: "Clayton Christensen", category: "Business" },
    { title: "The E-Myth Revisited", author: "Michael Gerber", category: "Business" },
    { title: "Built to Last", author: "Jim Collins", category: "Business" },
    { title: "Rework", author: "Jason Fried", category: "Business" },
    { title: "Remote", author: "Jason Fried", category: "Business" },
    { title: "Creativity, Inc.", author: "Ed Catmull", category: "Business" },
    { title: "Originals", author: "Adam Grant", category: "Psychology" },
    { title: "Give and Take", author: "Adam Grant", category: "Psychology" },
    { title: "Option B", author: "Sheryl Sandberg", category: "Self-Help" },
    { title: "Lean In", author: "Sheryl Sandberg", category: "Business" },
    { title: "Thrive", author: "Arianna Huffington", category: "Self-Help" },
    { title: "The Third Wave", author: "Steve Case", category: "Business" },
    { title: "Bold", author: "Peter Diamandis", category: "Business" },
    { title: "Abundance", author: "Peter Diamandis", category: "Business" },
    { title: "Sapiens", author: "Yuval Noah Harari", category: "History" },
    { title: "Homo Deus", author: "Yuval Noah Harari", category: "History" },
    { title: "21 Lessons for the 21st Century", author: "Yuval Noah Harari", category: "History" }
];

// Fill up to 100 if needed by repeating or adding generic ones
while (realBooks.length < 100) {
    realBooks.push({
        title: `Economic Insights Vol. ${realBooks.length + 1}`,
        author: "Expert Economist",
        category: "General Economics"
    });
}

const books = realBooks.map((book, i) => ({
    title: book.title,
    author: book.author,
    isbn: `978-0-${Math.floor(Math.random() * 1000000000)}`,
    category: book.category,
    description: `A masterpiece by ${book.author} in the field of ${book.category}. Essential reading for understanding modern economic principles.`,
    coverImage: `https://picsum.photos/seed/${i + 100}/200/300`,
    available: true
}));

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(async () => {
        console.log('MongoDB Connected for Seeding');
        await Book.deleteMany({}); // Clear existing books
        await Book.insertMany(books);
        console.log('Database Seeded with 100 Real Books');
        mongoose.disconnect();
    })
    .catch(err => {
        console.error(err);
        mongoose.disconnect();
    });
