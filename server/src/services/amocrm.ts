import axios from 'axios';

const AMOCRM_DOMAIN = process.env.AMOCRM_DOMAIN || 'grandbanquet';
const AMOCRM_ACCESS_TOKEN = process.env.AMOCRM_ACCESS_TOKEN || '';

interface AmoCRMDeal {
  name: string;
  price?: number;
  created_by?: number;
  custom_fields_values?: Array<{
    field_id: number;
    values: Array<{ value: string }>;
  }>;
}

interface EventRequestData {
  eventType: string;
  guestsCount: number;
  foodFormat: string;
  extras: string[];
  eventDate: string;
  priceMin: number;
  priceMax: number;
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
  companyName?: string;
}

// Create deal in AmoCRM
export const createAmoCRMDeal = async (data: EventRequestData): Promise<void> => {
  try {
    if (!AMOCRM_ACCESS_TOKEN) {
      console.warn('AmoCRM not configured, skipping integration');
      return;
    }

    const dealName = `${getEventTypeName(data.eventType)} — ${data.guestsCount} гостей — ${data.eventDate}`;
    
    const deal: AmoCRMDeal = {
      name: dealName,
      price: data.priceMax,
      custom_fields_values: [
        {
          field_id: 123456, // Replace with actual field ID for event type
          values: [{ value: data.eventType }],
        },
        {
          field_id: 123457, // Replace with actual field ID for guests count
          values: [{ value: data.guestsCount.toString() }],
        },
        {
          field_id: 123458, // Replace with actual field ID for food format
          values: [{ value: data.foodFormat }],
        },
        {
          field_id: 123459, // Replace with actual field ID for event date
          values: [{ value: data.eventDate }],
        },
        {
          field_id: 123460, // Replace with actual field ID for extras
          values: [{ value: data.extras.join(', ') }],
        },
      ],
    };

    // Add contact email if provided
    if (data.contactEmail) {
      deal.custom_fields_values?.push({
        field_id: 123461, // Replace with actual field ID for email
        values: [{ value: data.contactEmail }],
      });
    }

    // Add company name if provided
    if (data.companyName) {
      deal.custom_fields_values?.push({
        field_id: 123462, // Replace with actual field ID for company
        values: [{ value: data.companyName }],
      });
    }

    await axios.post(
      `https://${AMOCRM_DOMAIN}.amocrm.ru/api/v4/leads`,
      [deal],
      {
        headers: {
          Authorization: `Bearer ${AMOCRM_ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );

    console.log('Deal created in AmoCRM:', dealName);
  } catch (error) {
    console.error('AmoCRM integration error:', error);
    // Don't throw error - we don't want to break the main flow
  }
};

// Helper function to get Russian event type name
const getEventTypeName = (type: string): string => {
  const names: Record<string, string> = {
    wedding: 'Свадьба',
    corporate: 'Корпоратив',
    jubilee: 'Юбилей',
    buffet: 'Фуршет',
    conference: 'Конференция',
    birthday: 'День рождения',
  };
  return names[type] || type;
};