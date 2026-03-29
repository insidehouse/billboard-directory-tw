import { z } from 'zod/v4';

export const BillboardTypeEnum = z.enum([
  't_bar',
  'wall',
  'led',
  'bus_shelter',
  'mrt',
  'rooftop',
  'bridge',
  'other',
]);

export const AvailabilityEnum = z.enum(['available', 'occupied', 'unknown']);

export const PriceUnitEnum = z.enum(['month', 'quarter', 'year', 'campaign']);

export const MaterialEnum = z.enum(['vinyl', 'led_panel', 'backlit_film', 'painted', 'digital', 'other']);

export const IlluminationEnum = z.enum(['none', 'frontlit', 'backlit', 'led', 'digital']);

export const FacingEnum = z.enum(['north', 'south', 'east', 'west', 'northeast', 'northwest', 'southeast', 'southwest']);

export const BillboardSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  type: BillboardTypeEnum,
  city: z.string().min(1),
  city_slug: z.string().min(1),
  district: z.string().min(1),
  address: z.string().min(1),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),

  owner_name: z.string().optional(),
  owner_phone: z.string().optional(),
  owner_email: z.string().email().optional(),
  owner_line: z.string().optional(),

  width_m: z.number().positive().optional(),
  height_m: z.number().positive().optional(),
  material: MaterialEnum.optional(),
  illumination: IlluminationEnum.optional(),
  facing: FacingEnum.optional(),
  daily_traffic: z.number().nonnegative().optional(),

  price_min: z.number().nonnegative().optional(),
  price_max: z.number().nonnegative().optional(),
  price_unit: PriceUnitEnum.optional(),

  photos: z.array(z.string().url()).optional(),
  availability: AvailabilityEnum.optional(),
  google_maps_url: z.string().url().optional(),
  notes: z.string().optional(),
  last_verified: z.string().optional(),
  data_sources: z.array(z.string()).optional(),
}).refine(
  (data) => {
    if (data.price_min !== undefined && data.price_max !== undefined) {
      return data.price_min <= data.price_max;
    }
    return true;
  },
  { message: 'price_min must be <= price_max' }
);

export const FaqSchema = z.object({
  q: z.string().min(1),
  a: z.string().min(1),
});

export const CityContentSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().optional(),
  description: z.string().optional(),
  highlights: z.array(z.string()).optional(),
  faq: z.array(FaqSchema).optional(),
});

export type Billboard = z.infer<typeof BillboardSchema>;
export type CityContent = z.infer<typeof CityContentSchema>;
export type BillboardType = z.infer<typeof BillboardTypeEnum>;
export type Availability = z.infer<typeof AvailabilityEnum>;
