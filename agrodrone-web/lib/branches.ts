export type Branch = {
  id: string;
  name: string;
  photo?: string;
  photoAlt?: string;
  address?: string[];
  mapsUrl?: string;
};
export const branches: Branch[] = [
  {
    id: "morelos",
    name: "Morelos",
    photo: "/images/sucursales/morelos.webp",
    photoAlt: "Sucursal Agrodrone de Yecapixtla, Morelos",
    address: [
      "Boulevard las Palmas S/N",
      "Colonia Centro, C.P. 62820",
      "Yecapixtla, Morelos",
    ],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(
        "Boulevard las Palmas S/N, Colonia Centro, 62820 Yecapixtla, Morelos, México",
      ),
  },
  {
    id: "chihuahua",
    name: "Chihuahua",
    photo: "/images/sucursales/chihuahua.webp",
    photoAlt:
      "Fachada de la sucursal Agrodrone en Santa Rosalía de Camargo, Chihuahua",
    address: [
      "González Ortega #1144",
      "Morelos",
      "Santa Rosalía de Camargo, Chihuahua",
    ],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(
        "González Ortega 1144, Morelos, Santa Rosalía de Camargo, Chihuahua, México",
      ),
  },
];
