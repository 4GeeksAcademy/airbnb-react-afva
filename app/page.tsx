import { HomeContent } from "@/components/home/HomeContent";
import { accommodations } from "@/data/accommodations";
import { categories } from "@/data/categories";

const Home = () => <HomeContent accommodations={accommodations} categories={categories} />;

export default Home;
