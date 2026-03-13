import { getRestaurant } from "@/lib/getRestaurant";
import { getSocialMediaLinks } from "@/lib/socialMedia";
import ContactClient from "./Contactclient";

const Contact = async () => {
  const restaurant = await getRestaurant();

  if (!restaurant) {
    return (
      <section className="w-full bg-white py-4 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[#095241]/70">
            Failed to load restaurant data
          </p>
        </div>
      </section>
    );
  }

  const socialMediaLinks = getSocialMediaLinks(
    (restaurant as any)?.socialMedias,
  );

  return (
    <ContactClient
      restaurant={restaurant}
      socialMediaLinks={socialMediaLinks}
    />
  );
};

export default Contact;
