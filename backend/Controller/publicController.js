import Signup from '../Models/Signup.js';
import AdminContent from '../Models/AdminContent.js';
import Product from '../Models/product.js';

const pickActive = (items) => items.filter((item) => item?.data?.status !== 'Inactive');

export const getLandingContent = async (req, res) => {
  try {
    const [heroDocs, categoryDocs, howDocs, benefitDocs, ctaDocs, aboutDocs] = await Promise.all([
      AdminContent.find({ type: 'Hero' }).sort({ _id: -1 }),
      AdminContent.find({ type: 'Categories' }).sort({ _id: -1 }),
      AdminContent.find({ type: 'HowItWorks' }).sort({ _id: -1 }),
      AdminContent.find({ type: 'Benefits' }).sort({ _id: -1 }),
      AdminContent.find({ type: 'SellCTA' }).sort({ _id: -1 }),
      AdminContent.find({ type: 'About' }).sort({ _id: -1 }),
    ]);

    const hero = pickActive(heroDocs)[0]?.data || null;
    const categories = pickActive(categoryDocs).map((doc) => ({
      id: doc._id,
      name: doc.data?.categoryName || '',
      icon: doc.data?.iconClass || 'bi-tag',
    })).filter((c) => c.name);
    const howItWorks = pickActive(howDocs).map((doc, index) => ({
      id: doc._id,
      title: doc.data?.stepTitle || '',
      icon: doc.data?.iconClass || 'bi-circle',
      description: doc.data?.stepDescription || '',
      order: index,
    })).filter((s) => s.title || s.description);
    const benefits = pickActive(benefitDocs).map((doc) => ({
      id: doc._id,
      title: doc.data?.title || '',
      icon: doc.data?.iconClass || 'bi-star',
      description: doc.data?.description || '',
    })).filter((b) => b.title || b.description);
    const cta = pickActive(ctaDocs)[0]?.data || null;
    const about = pickActive(aboutDocs)[0]?.data || null;

    res.status(200).json({ hero, categories, howItWorks, benefits, cta, about });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLandingStats = async (req, res) => {
  try {
    const [activeListings, studentsJoined] = await Promise.all([
      Product.countDocuments(),
      Signup.countDocuments({ role: { $in: ['Buyer', 'Seller'] } }),
    ]);

    res.status(200).json({
      activeListings,
      studentsJoined,
      // Successful Exchanges omitted: no reliable completion/exchange tracking in current schema.
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
