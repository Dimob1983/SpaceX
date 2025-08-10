import ky from "ky";

export type DataProps = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
};

export default async function GetData(): Promise<DataProps[]> {
  return await ky
    .get(
      "https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json"
    )
    .json();
}
