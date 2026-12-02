import { CatalogContent } from "@/components/catalog/CatalogContent";
import { accommodations } from "@/data/accommodations";

const CatalogPage = () => <CatalogContent accommodations={accommodations} />;

export default CatalogPage;