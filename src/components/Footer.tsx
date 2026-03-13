import { getRestaurant } from "@/lib/getRestaurant";
import { groupOpeningHours } from "@/lib/openingHours";
import { getSocialMediaLinks } from "@/lib/socialMedia";
import FooterClient from "./FooterClient";

const Footer = async () => {
  const restaurant = await getRestaurant();

  if (!restaurant) {
    return (
      <footer className="w-full bg-[#095241] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-center text-white/60">
            Failed to load restaurant data
          </p>
        </div>
      </footer>
    );
  }

  const openingHoursGroups = groupOpeningHours((restaurant as any)?.openHours);
  const socialMediaLinks = getSocialMediaLinks(
    (restaurant as any)?.socialMedias,
  );

  return (
    <FooterClient
      restaurant={restaurant}
      openingHoursGroups={openingHoursGroups}
      socialMediaLinks={socialMediaLinks}
    />
  );
};

export default Footer;
