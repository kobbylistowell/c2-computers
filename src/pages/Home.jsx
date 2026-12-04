
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import About from "../components/About";
import SpecialOffers from "../components/SpecialOffers";
import CustomerReviews from "../components/CustomerReviews";
import FAQ from "../components/FAQ";
import VisitStore from "../components/VisitStore";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <About />
      <SpecialOffers />
      <CustomerReviews />
        <FAQ />
      <VisitStore />
    </>
  );
}
