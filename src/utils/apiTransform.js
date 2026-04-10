const assignLiquidity = (category, riskLevel) => {
  if (category === 'savings') return 'easy';
  if (category === 'insurance') return 'locked';
  if (category === 'crypto') return 'moderate';
  if (category === 'investment') {
    if (riskLevel === 'low') return 'easy';
    if (riskLevel === 'medium') return 'moderate';
    return 'locked';
  }
  return 'moderate';
};

const assignTimeHorizon = (riskLevel, category) => {
  if (category === 'crypto') return 'long';
  if (category === 'savings') return 'short';
  if (riskLevel === 'low') return 'medium';
  if (riskLevel === 'medium') return 'medium';
  return 'long';
};

const categoryMapping = {
  'electronics': 'investment',
  'jewelery': 'savings',
  "men's clothing": 'insurance',
  "women's clothing": 'crypto'
};

const riskMapping = {
  'investment': 'medium',
  'savings': 'low',
  'insurance': 'low',
  'crypto': 'high'
};

export const transformToFinancialProduct = (apiProduct) => {
  const category = categoryMapping[apiProduct.category] || 'investment';
  const riskLevel = riskMapping[category];
  
  const seed = apiProduct.id % 100;
  
  let expectedReturn;
  switch(riskLevel) {
    case 'low':
      expectedReturn = 3 + (seed % 4);
      break;
    case 'medium':
      expectedReturn = 7 + (seed % 5);
      break;
    case 'high':
      expectedReturn = 12 + (seed % 15);
      break;
    default:
      expectedReturn = 5;
  }
  
  const minInvestment = Math.max(1000, Math.round(apiProduct.price * 800));
  
  return {
    id: apiProduct.id,
    name: apiProduct.title.length > 50 ? apiProduct.title.substring(0, 50) : apiProduct.title,
    category: category,
    description: apiProduct.description,
    expectedReturn: parseFloat(expectedReturn.toFixed(2)),
    riskLevel: riskLevel,
    liquidity: assignLiquidity(category, riskLevel),
    timeHorizon: assignTimeHorizon(riskLevel, category),
    minInvestment: minInvestment,
    image: apiProduct.image,
    originalPrice: apiProduct.price
  };
};

export const fetchAndTransformProducts = async () => {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    const data = await response.json();
    return data.map(transformToFinancialProduct);
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};