interface PriceEstimateRequest {
  eventType: string;
  guestsCount: number;
  foodFormat: string;
  extras: string[];
  eventDate: string;
}

interface PriceEstimate {
  min: number;
  max: number;
  breakdown?: {
    basePrice: number;
    extrasPrice: number;
    seasonCoefficient: number;
  };
}

// Base price per guest by event type (in rubles)
const BASE_PRICE_PER_GUEST: Record<string, number> = {
  wedding: 4500,
  corporate: 3800,
  jubilee: 4200,
  buffet: 2800,
  conference: 2500,
  birthday: 3500,
};

// Extra services pricing
const EXTRAS_PRICING: Record<string, number> = {
  waiters: 2500, // per waiter
  decor: 15000, // flat fee
  alcohol: 800, // per guest
  chef: 35000, // flat fee
  music: 45000, // flat fee
  host: 40000, // flat fee
};

// Food format multipliers
const FOOD_FORMAT_MULTIPLIER: Record<string, number> = {
  banquet: 1.0,
  buffet: 0.65,
  'coffee-break': 0.35,
  combo: 0.85,
};

// Get seasonal coefficient based on date
const getSeasonCoefficient = (date: Date): number => {
  const month = date.getMonth() + 1; // 1-12
  const day = date.getDate();

  // December (New Year season) - highest demand
  if (month === 12) {
    // Last week of December
    if (day >= 20) return 1.4;
    return 1.25;
  }

  // January (post-New Year)
  if (month === 1) {
    if (day <= 10) return 1.35;
    return 1.15;
  }

  // May (graduation season)
  if (month === 5) {
    return 1.2;
  }

  // June (wedding season)
  if (month === 6) {
    return 1.25;
  }

  // July-August (summer season)
  if (month === 7 || month === 8) {
    return 1.15;
  }

  // September (autumn weddings)
  if (month === 9) {
    return 1.2;
  }

  // February-March (low season)
  if (month === 2 || month === 3) {
    return 0.9;
  }

  // April, October, November - standard season
  return 1.0;
};

// Calculate waiters needed (1 per 12 guests)
const calculateWaiters = (guestsCount: number): number => {
  return Math.ceil(guestsCount / 12);
};

// Calculate price estimate
export const calculatePriceEstimate = (
  request: PriceEstimateRequest
): PriceEstimate => {
  const { eventType, guestsCount, foodFormat, extras, eventDate } = request;
  const eventDateObj = new Date(eventDate);

  // Base price calculation
  const basePricePerGuest = BASE_PRICE_PER_GUEST[eventType] || 3500;
  const foodFormatMultiplier = FOOD_FORMAT_MULTIPLIER[foodFormat] || 1.0;
  
  let basePrice = basePricePerGuest * guestsCount * foodFormatMultiplier;

  // Calculate extras
  let extrasPrice = 0;
  
  if (extras.includes('waiters')) {
    const waitersCount = calculateWaiters(guestsCount);
    extrasPrice += waitersCount * EXTRAS_PRICING.waiters;
  }
  
  if (extras.includes('decor')) {
    extrasPrice += EXTRAS_PRICING.decor;
  }
  
  if (extras.includes('alcohol')) {
    extrasPrice += guestsCount * EXTRAS_PRICING.alcohol;
  }
  
  if (extras.includes('chef')) {
    extrasPrice += EXTRAS_PRICING.chef;
  }
  
  if (extras.includes('music')) {
    extrasPrice += EXTRAS_PRICING.music;
  }
  
  if (extras.includes('host')) {
    extrasPrice += EXTRAS_PRICING.host;
  }

  // Apply seasonal coefficient
  const seasonCoefficient = getSeasonCoefficient(eventDateObj);

  // Calculate min/max with variance
  const minPrice = basePrice * 0.85 * seasonCoefficient;
  const maxPrice = (basePrice + extrasPrice) * 1.15 * seasonCoefficient;

  return {
    min: Math.round(minPrice),
    max: Math.round(maxPrice),
    breakdown: {
      basePrice: Math.round(basePrice),
      extrasPrice: Math.round(extrasPrice),
      seasonCoefficient,
    },
  };
};

// Validate request data
export const validateEstimateRequest = (request: any): string | null => {
  if (!request.eventType || !BASE_PRICE_PER_GUEST[request.eventType]) {
    return 'Invalid event type';
  }
  
  if (!request.guestsCount || request.guestsCount < 30 || request.guestsCount > 1000) {
    return 'Guests count must be between 30 and 1000';
  }
  
  if (!request.foodFormat || !FOOD_FORMAT_MULTIPLIER[request.foodFormat]) {
    return 'Invalid food format';
  }
  
  if (!request.eventDate) {
    return 'Event date is required';
  }
  
  const eventDate = new Date(request.eventDate);
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 14);
  
  if (eventDate < minDate) {
    return 'Event date must be at least 14 days from now';
  }
  
  return null;
};