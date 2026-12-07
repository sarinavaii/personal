import { About, ContactCTA, FeaturedWork, Hero, LatestPosts, TechStack } from "@sections/home";

const HomeTemplate = () => {
    return (
        <>
            <Hero />
            <FeaturedWork />
            <LatestPosts />
            <About compact />
            <TechStack />
            <ContactCTA />
        </>
    );
};

export default HomeTemplate;
