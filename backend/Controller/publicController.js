import Signup from '../Models/Signup.js';
import AdminContent from '../Models/AdminContent.js';
import Product from '../Models/product.js';

const activeContentFilter = (type) => ({ type, 'data.status': { $ne: 'Inactive' } });
const latestContent = (type) =>
  AdminContent.findOne(activeContentFilter(type)).sort({ _id: -1 }).lean();
const activeContent = (type) =>
  AdminContent.find(activeContentFilter(type)).sort({ _id: -1 }).lean();

export const getLandingContent = async (req, res) => {
  try {
    const [heroDoc, categoryDocs, howDocs, benefitDocs, ctaDoc, aboutDoc] = await Promise.all([
      latestContent('Hero'),
      activeContent('Categories'),
      activeContent('HowItWorks'),
      activeContent('Benefits'),
      latestContent('SellCTA'),
      latestContent('About'),
    ]);

    const categories = categoryDocs.map((doc) => ({
      id: doc._id,
      name: doc.data?.categoryName || '',
      icon: doc.data?.iconClass || 'bi-tag',
    })).filter((c) => c.name);
    const howItWorks = howDocs.map((doc, index) => ({
      id: doc._id,
      title: doc.data?.stepTitle || '',
      icon: doc.data?.iconClass || 'bi-circle',
      description: doc.data?.stepDescription || '',
      order: index,
    })).filter((s) => s.title || s.description);
    const benefits = benefitDocs.map((doc) => ({
      id: doc._id,
      title: doc.data?.title || '',
      icon: doc.data?.iconClass || 'bi-star',
      description: doc.data?.description || '',
    })).filter((b) => b.title || b.description);

    res.status(200).json({
      hero: heroDoc?.data || null,
      categories,
      howItWorks,
      benefits,
      cta: ctaDoc?.data || null,
      about: aboutDoc?.data || null,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAboutContent = async (req, res) => {
  try {
    const aboutDoc = await latestContent('About');
    res.status(200).json({ about: aboutDoc?.data || null });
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
