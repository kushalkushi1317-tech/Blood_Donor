export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface CityData {
  name: string;
  latitude: number;
  longitude: number;
}

export interface DistrictData {
  name: string;
  cities: CityData[];
  latitude: number;
  longitude: number;
}

export interface StateData {
  name: string;
  code: string;
  districts: DistrictData[];
}

export const INDIAN_STATES: StateData[] = [
  {
    name: 'Karnataka',
    code: 'KA',
    districts: [
      {
        name: 'Bengaluru Urban',
        latitude: 12.9716,
        longitude: 77.5946,
        cities: [
          { name: 'Bengaluru Central', latitude: 12.9716, longitude: 77.5946 },
          { name: 'Koramangala', latitude: 12.9352, longitude: 77.6245 },
          { name: 'Indiranagar', latitude: 12.9784, longitude: 77.6408 },
          { name: 'Jayanagar', latitude: 12.9308, longitude: 77.5838 },
          { name: 'Whitefield', latitude: 12.9698, longitude: 77.7499 },
          { name: 'Electronic City', latitude: 12.8458, longitude: 77.6658 },
          { name: 'Hebbal', latitude: 13.0358, longitude: 77.5970 },
          { name: 'Yelahanka', latitude: 13.1007, longitude: 77.5963 }
        ]
      },
      {
        name: 'Bengaluru Rural',
        latitude: 13.2284,
        longitude: 77.5544,
        cities: [
          { name: 'Devanahalli', latitude: 13.2483, longitude: 77.7126 },
          { name: 'Doddaballapura', latitude: 13.2929, longitude: 77.5428 },
          { name: 'Hosakote', latitude: 13.0699, longitude: 77.7981 },
          { name: 'Nelamangala', latitude: 13.0984, longitude: 77.3879 }
        ]
      },
      {
        name: 'Davanagere',
        latitude: 14.4644,
        longitude: 75.9218,
        cities: [
          { name: 'Davanagere City', latitude: 14.4644, longitude: 75.9218 },
          { name: 'Harihar', latitude: 14.5126, longitude: 75.8038 },
          { name: 'Channagiri', latitude: 14.0253, longitude: 75.9287 },
          { name: 'Honnali', latitude: 14.2444, longitude: 75.6425 },
          { name: 'Jagalur', latitude: 14.5244, longitude: 76.3533 }
        ]
      },
      {
        name: 'Mysuru',
        latitude: 12.2958,
        longitude: 76.6394,
        cities: [
          { name: 'Mysuru City', latitude: 12.2958, longitude: 76.6394 },
          { name: 'Nanjangud', latitude: 12.1192, longitude: 76.6806 },
          { name: 'Hunsur', latitude: 12.3094, longitude: 76.2878 },
          { name: 'T. Narasipura', latitude: 12.2154, longitude: 76.9042 }
        ]
      },
      {
        name: 'Hubballi-Dharwad',
        latitude: 15.3647,
        longitude: 75.1240,
        cities: [
          { name: 'Hubballi', latitude: 15.3647, longitude: 75.1240 },
          { name: 'Dharwad', latitude: 15.4589, longitude: 75.0078 },
          { name: 'Navalgund', latitude: 15.5658, longitude: 75.3614 },
          { name: 'Kundgol', latitude: 15.2575, longitude: 75.2536 }
        ]
      },
      {
        name: 'Mangaluru (Dakshina Kannada)',
        latitude: 12.9141,
        longitude: 74.8560,
        cities: [
          { name: 'Mangaluru City', latitude: 12.9141, longitude: 74.8560 },
          { name: 'Bantwal', latitude: 12.8953, longitude: 75.0345 },
          { name: 'Puttur', latitude: 12.7667, longitude: 75.2000 },
          { name: 'Belthangady', latitude: 13.0000, longitude: 75.2500 }
        ]
      },
      {
        name: 'Shivamogga',
        latitude: 13.9299,
        longitude: 75.5681,
        cities: [
          { name: 'Shivamogga City', latitude: 13.9299, longitude: 75.5681 },
          { name: 'Bhadravati', latitude: 13.8409, longitude: 75.7028 },
          { name: 'Sagar', latitude: 14.1670, longitude: 75.0306 },
          { name: 'Thirthahalli', latitude: 13.6931, longitude: 75.2444 },
          { name: 'Shikaripura', latitude: 14.2700, longitude: 75.3500 }
        ]
      },
      {
        name: 'Ballari',
        latitude: 15.1394,
        longitude: 76.9214,
        cities: [
          { name: 'Ballari City', latitude: 15.1394, longitude: 76.9214 },
          { name: 'Siruguppa', latitude: 15.6322, longitude: 76.8967 },
          { name: 'Sandur', latitude: 15.0869, longitude: 76.5492 },
          { name: 'Kampli', latitude: 15.3986, longitude: 76.6083 }
        ]
      },
      {
        name: 'Belagavi',
        latitude: 15.8497,
        longitude: 74.4977,
        cities: [
          { name: 'Belagavi City', latitude: 15.8497, longitude: 74.4977 },
          { name: 'Gokak', latitude: 16.1689, longitude: 74.8256 },
          { name: 'Chikkodi', latitude: 16.4297, longitude: 74.5986 },
          { name: 'Bailhongal', latitude: 15.8167, longitude: 74.8667 }
        ]
      },
      {
        name: 'Tumakuru',
        latitude: 13.3409,
        longitude: 77.1010,
        cities: [
          { name: 'Tumakuru City', latitude: 13.3409, longitude: 77.1010 },
          { name: 'Tiptur', latitude: 13.2564, longitude: 76.4789 },
          { name: 'Madhugiri', latitude: 13.6631, longitude: 77.2094 },
          { name: 'Sira', latitude: 13.7431, longitude: 76.9083 }
        ]
      },
      {
        name: 'Udupi',
        latitude: 13.3409,
        longitude: 74.7421,
        cities: [
          { name: 'Udupi City', latitude: 13.3409, longitude: 74.7421 },
          { name: 'Manipal', latitude: 13.3525, longitude: 74.7865 },
          { name: 'Kundapura', latitude: 13.6264, longitude: 74.6931 },
          { name: 'Karkala', latitude: 13.2167, longitude: 74.9972 }
        ]
      },
      {
        name: 'Kalaburagi',
        latitude: 17.3297,
        longitude: 76.8343,
        cities: [
          { name: 'Kalaburagi City', latitude: 17.3297, longitude: 76.8343 },
          { name: 'Sedam', latitude: 17.1814, longitude: 77.2881 },
          { name: 'Aland', latitude: 17.5614, longitude: 76.5681 }
        ]
      },
      {
        name: 'Hassan',
        latitude: 13.0033,
        longitude: 76.1004,
        cities: [
          { name: 'Hassan City', latitude: 13.0033, longitude: 76.1004 },
          { name: 'Arsikere', latitude: 13.3131, longitude: 76.2575 },
          { name: 'Channarayapatna', latitude: 12.9022, longitude: 76.3889 }
        ]
      }
    ]
  },
  {
    name: 'Maharashtra',
    code: 'MH',
    districts: [
      {
        name: 'Mumbai City',
        latitude: 18.9220,
        longitude: 72.8347,
        cities: [
          { name: 'South Mumbai', latitude: 18.9220, longitude: 72.8347 },
          { name: 'Bandra', latitude: 19.0596, longitude: 72.8295 },
          { name: 'Andheri', latitude: 19.1136, longitude: 72.8697 },
          { name: 'Borivali', latitude: 19.2307, longitude: 72.8567 }
        ]
      },
      {
        name: 'Pune',
        latitude: 18.5204,
        longitude: 73.8567,
        cities: [
          { name: 'Pune Central', latitude: 18.5204, longitude: 73.8567 },
          { name: 'Hinjawadi', latitude: 18.5913, longitude: 73.7389 },
          { name: 'Kothrud', latitude: 18.5074, longitude: 73.8077 },
          { name: 'Viman Nagar', latitude: 18.5679, longitude: 73.9143 }
        ]
      },
      {
        name: 'Nagpur',
        latitude: 21.1458,
        longitude: 79.0882,
        cities: [
          { name: 'Nagpur City', latitude: 21.1458, longitude: 79.0882 },
          { name: 'Kamptee', latitude: 21.2231, longitude: 79.1975 }
        ]
      }
    ]
  },
  {
    name: 'Delhi NCR',
    code: 'DL',
    districts: [
      {
        name: 'Central Delhi',
        latitude: 28.6139,
        longitude: 77.2090,
        cities: [
          { name: 'Connaught Place', latitude: 28.6315, longitude: 77.2167 },
          { name: 'Karol Bagh', latitude: 28.6514, longitude: 77.1907 }
        ]
      },
      {
        name: 'South Delhi',
        latitude: 28.5355,
        longitude: 77.2410,
        cities: [
          { name: 'Saket', latitude: 28.5245, longitude: 77.2066 },
          { name: 'Hauz Khas', latitude: 28.5494, longitude: 77.2001 }
        ]
      },
      {
        name: 'Gurugram',
        latitude: 28.4595,
        longitude: 77.0266,
        cities: [
          { name: 'Cyber City', latitude: 28.4907, longitude: 77.0901 },
          { name: 'Sohna Road', latitude: 28.3815, longitude: 77.0426 }
        ]
      },
      {
        name: 'Noida',
        latitude: 28.5355,
        longitude: 77.3910,
        cities: [
          { name: 'Sector 18', latitude: 28.5708, longitude: 77.3271 },
          { name: 'Sector 62', latitude: 28.6256, longitude: 77.3627 }
        ]
      }
    ]
  },
  {
    name: 'Tamil Nadu',
    code: 'TN',
    districts: [
      {
        name: 'Chennai',
        latitude: 13.0827,
        longitude: 80.2707,
        cities: [
          { name: 'T Nagar', latitude: 13.0418, longitude: 80.2341 },
          { name: 'Adyar', latitude: 13.0012, longitude: 80.2565 },
          { name: 'Anna Nagar', latitude: 13.0850, longitude: 80.2101 }
        ]
      },
      {
        name: 'Coimbatore',
        latitude: 11.0168,
        longitude: 76.9558,
        cities: [
          { name: 'Gandhipuram', latitude: 11.0183, longitude: 76.9639 },
          { name: 'RS Puram', latitude: 11.0114, longitude: 76.9482 }
        ]
      }
    ]
  },
  {
    name: 'Telangana',
    code: 'TS',
    districts: [
      {
        name: 'Hyderabad',
        latitude: 17.3850,
        longitude: 78.4867,
        cities: [
          { name: 'Banjara Hills', latitude: 17.4156, longitude: 78.4357 },
          { name: 'HITEC City', latitude: 17.4435, longitude: 78.3772 },
          { name: 'Secunderabad', latitude: 17.4399, longitude: 78.4983 }
        ]
      }
    ]
  },
  {
    name: 'Kerala',
    code: 'KL',
    districts: [
      {
        name: 'Ernakulam (Kochi)',
        latitude: 9.9816,
        longitude: 76.2999,
        cities: [
          { name: 'MG Road Kochi', latitude: 9.9704, longitude: 76.2818 },
          { name: 'Kakkanad', latitude: 10.0159, longitude: 76.3419 }
        ]
      },
      {
        name: 'Thiruvananthapuram',
        latitude: 8.5241,
        longitude: 76.9366,
        cities: [
          { name: 'Trivandrum Central', latitude: 8.5241, longitude: 76.9366 },
          { name: 'Technopark', latitude: 8.5581, longitude: 76.8812 }
        ]
      }
    ]
  },
  {
    name: 'West Bengal',
    code: 'WB',
    districts: [
      {
        name: 'Kolkata',
        latitude: 22.5726,
        longitude: 88.3639,
        cities: [
          { name: 'Park Street', latitude: 22.5513, longitude: 88.3524 },
          { name: 'Salt Lake', latitude: 22.5867, longitude: 88.4178 }
        ]
      }
    ]
  },
  {
    name: 'Gujarat',
    code: 'GJ',
    districts: [
      {
        name: 'Ahmedabad',
        latitude: 23.0225,
        longitude: 72.5714,
        cities: [
          { name: 'Navrangpura', latitude: 23.0373, longitude: 72.5583 },
          { name: 'SG Highway', latitude: 23.0560, longitude: 72.5110 }
        ]
      }
    ]
  },
  {
    name: 'Andhra Pradesh',
    code: 'AP',
    districts: [
      {
        name: 'Visakhapatnam',
        latitude: 17.6868,
        longitude: 83.2185,
        cities: [
          { name: 'MVP Colony', latitude: 17.7420, longitude: 83.3364 },
          { name: 'Gajuwaka', latitude: 17.6917, longitude: 83.2173 }
        ]
      }
    ]
  },
  {
    name: 'Rajasthan',
    code: 'RJ',
    districts: [
      {
        name: 'Jaipur',
        latitude: 26.9124,
        longitude: 75.7873,
        cities: [
          { name: 'Malviya Nagar', latitude: 26.8530, longitude: 75.8173 },
          { name: 'Vaishali Nagar', latitude: 26.9075, longitude: 75.7397 }
        ]
      }
    ]
  },
  {
    name: 'Uttar Pradesh',
    code: 'UP',
    districts: [
      {
        name: 'Lucknow',
        latitude: 26.8467,
        longitude: 80.9462,
        cities: [
          { name: 'Hazratganj', latitude: 26.8525, longitude: 80.9431 },
          { name: 'Gomti Nagar', latitude: 26.8614, longitude: 80.9996 }
        ]
      }
    ]
  }
];

export const ALL_INDIAN_STATE_NAMES = [
  'Karnataka',
  'Maharashtra',
  'Delhi NCR',
  'Tamil Nadu',
  'Telangana',
  'Kerala',
  'Gujarat',
  'West Bengal',
  'Andhra Pradesh',
  'Rajasthan',
  'Uttar Pradesh',
  'Punjab',
  'Haryana',
  'Madhya Pradesh',
  'Bihar',
  'Odisha',
  'Assam',
  'Uttarakhand',
  'Jharkhand',
  'Chhattisgarh',
  'Himachal Pradesh',
  'Goa',
  'Jammu & Kashmir',
  'Chandigarh',
  'Puducherry'
];

/**
 * Calculates distance between two coordinates in kilometers using Haversine formula
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Radius of the Earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;
  return Math.round(d * 10) / 10; // Round to 1 decimal place
}

export function getDistricts(stateName: string): DistrictData[] {
  const state = INDIAN_STATES.find(
    (s) => s.name.toLowerCase() === stateName.toLowerCase()
  );
  return state ? state.districts : [];
}

export function getCities(stateName: string, districtName: string): CityData[] {
  const districts = getDistricts(stateName);
  const district = districts.find(
    (d) => d.name.toLowerCase() === districtName.toLowerCase()
  );
  return district ? district.cities : [];
}
