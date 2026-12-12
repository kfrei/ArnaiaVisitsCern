export interface HotelPhoto {
  src: string;
  /** CSS object-position, useful for tall portrait photos */
  pos?: string;
  captionEl: string;
  captionEn: string;
}

export interface Hotel {
  id: string;
  name: string;
  cityEl: string;
  cityEn: string;
  nightsEl: string;
  nightsEn: string;
  datesEl: string;
  datesEn: string;
  descEl: string;
  descEn: string;
  mapsUrl: string;
  bookingUrl: string;
  photos: HotelPhoto[];
}

export const HOTELS: Hotel[] = [
  {
    id: 'planb-chamonix',
    name: 'PlanB Living Chamonix - Hôtel',
    cityEl: 'Chamonix, Γαλλία',
    cityEn: 'Chamonix, France',
    nightsEl: '1η διανυκτέρευση',
    nightsEn: '1st overnight stay',
    datesEl: 'Σάββατο 3 Απριλίου 2027',
    datesEn: 'Saturday, 3 April 2027',
    descEl: 'Σύγχρονο ξενοδοχείο στο κέντρο του Chamonix, με θέα στις χιονισμένες κορυφές του Mont Blanc.',
    descEn: 'A modern hotel in the heart of Chamonix, with views of the snow-capped Mont Blanc peaks.',
    mapsUrl:
      'https://www.google.com/maps/place/Plan+B+Hotel/@45.9173878,6.864231,17z/data=!4m20!1m10!3m9!1s0x47894e71fc694693:0xc24b21b6d992066d!2sPlan+B+Hotel!5m2!4m1!1i2!8m2!3d45.9173878!4d6.8668113!16s%2Fg%2F11j08byqk4!3m8!1s0x47894e71fc694693:0xc24b21b6d992066d!5m2!4m1!1i2!8m2!3d45.9173878!4d6.8668113!16s%2Fg%2F11j08byqk4',
    bookingUrl:
      'https://www.booking.com/hotel/fr/plan-b-living-chamonix-chamonix-mont-blanc.html',
    photos: [
      {
        src: '/images/hotels/planb-exterior.jpg',
        captionEl: 'Το PlanB Living Chamonix κάτω από το Mont Blanc',
        captionEn: 'PlanB Living Chamonix beneath Mont Blanc',
      },
      {
        src: '/images/hotels/planb-view.jpg',
        captionEl: 'Θέα στο Mont Blanc από το μπαλκόνι',
        captionEn: 'Mont Blanc view from the balcony',
      },
      {
        src: '/images/hotels/planb-lounge.jpg',
        captionEl: 'Το σαλόνι με μπιλιάρδο και σκάκι',
        captionEn: 'Lounge with billiards and chess',
      },
      {
        src: '/images/hotels/planb-attic.jpg',
        captionEl: 'Άνετο δωμάτιο σε ξύλινη σοφίτα',
        captionEn: 'Cosy wood-panelled attic room',
      },
      {
        src: '/images/hotels/planb-restaurant.jpg',
        captionEl: 'Ο χώρος του εστιατορίου',
        captionEn: 'The restaurant area',
      },
    ],
  },
  {
    id: 'adagio-annecy',
    name: 'Aparthotel Adagio Annecy Centre',
    cityEl: 'Annecy, Γαλλία',
    cityEn: 'Annecy, France',
    nightsEl: '2η & 3η διανυκτέρευση',
    nightsEn: '2nd & 3rd overnight stays',
    datesEl: 'Κυριακή 4 & Δευτέρα 5 Απριλίου 2027',
    datesEn: 'Sunday 4 & Monday 5 April 2027',
    descEl: 'Άνετο aparthotel στο κέντρο του Annecy, κοντά στην Παλιά Πόλη, τα κανάλια και τη λίμνη.',
    descEn: 'A comfortable aparthotel in central Annecy, close to the Old Town, the canals and the lake.',
    mapsUrl:
      'https://www.google.com/maps/place/Aparthotel+Adagio+Annecy+Centre/@45.9032717,6.1201228,17z/data=!3m1!4b1!4m9!3m8!1s0x478b8ff79467cc59:0x9926cad201a78fa6!5m2!4m1!1i2!8m2!3d45.9032717!4d6.1227031!16s%2Fg%2F1tgplx_2',
    bookingUrl: 'https://www.booking.com/hotel/fr/aparthotel-adagio-annecy-centre.html',
    photos: [
      {
        src: '/images/hotels/adagio-lobby.jpg',
        captionEl: 'Η υποδοχή και ο κοινόχρηστος χώρος',
        captionEn: 'Reception and lounge area',
      },
      {
        src: '/images/hotels/adagio-entrance.jpg',
        pos: 'center 30%',
        captionEl: 'Η είσοδος του Adagio Annecy Centre',
        captionEn: 'The Adagio Annecy Centre entrance',
      },
      {
        src: '/images/hotels/adagio-bar.jpg',
        captionEl: 'Το καφέ & μπαρ του ξενοδοχείου',
        captionEn: 'The hotel café & bar',
      },
      {
        src: '/images/hotels/adagio-apartment.jpg',
        captionEl: 'Άνετο διαμέρισμα με ξεχωριστό χώρο ύπνου',
        captionEn: 'Comfortable apartment with a separate sleeping area',
      },
    ],
  },
  {
    id: 'klima-milano',
    name: 'Klima Hotel Milano Fiere',
    cityEl: 'Μιλάνο, Ιταλία',
    cityEn: 'Milan, Italy',
    nightsEl: '4η διανυκτέρευση',
    nightsEn: '4th overnight stay',
    datesEl: 'Τρίτη 6 Απριλίου 2027',
    datesEn: 'Tuesday, 6 April 2027',
    descEl: 'Σύγχρονο οικολογικό ξενοδοχείο με πρόσοψη από ηλιακά πάνελ, για την τελευταία μας βραδιά στο Μιλάνο.',
    descEn: 'A modern eco-friendly hotel with a solar-panel façade, for our last night in Milan.',
    mapsUrl:
      'https://www.google.com/maps/place/Klima+Hotel+Milano+Fiere/@45.5149224,9.1137046,17z/data=!4m10!3m9!1s0x4786c024ee62ac15:0x22478097413fd414!5m3!1s2027-01-10!4m1!1i2!8m2!3d45.5149224!4d9.1162849!16s%2Fg%2F1hdzrb2gp',
    bookingUrl: 'https://www.booking.com/searchresults.html?ss=Klima+Hotel+Milano+Fiere',
    photos: [
      {
        src: '/images/hotels/klima-garden-lounge.jpg',
        captionEl: 'Το σαλόνι με τον κάθετο κήπο',
        captionEn: 'The lounge with its living green wall',
      },
      {
        src: '/images/hotels/klima-exterior.jpg',
        pos: 'center 25%',
        captionEl: 'Το Klima Hotel Milano Fiere',
        captionEn: 'Klima Hotel Milano Fiere',
      },
      {
        src: '/images/hotels/klima-room.jpg',
        captionEl: 'Δωμάτιο με διπλό κρεβάτι',
        captionEn: 'Double room',
      },
      {
        src: '/images/hotels/klima-lounge.jpg',
        captionEl: 'Ο χώρος εστίασης & αναψυχής',
        captionEn: 'Dining & lounge area',
      },
    ],
  },
];
