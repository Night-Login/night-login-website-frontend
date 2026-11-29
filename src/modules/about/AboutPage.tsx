import Chatbot from "@/components/Elements/Chatbot";
import Footer from "@/components/Elements/Footer";
import AboutInteractive from "@/modules/about/components/AboutInteractive";

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <AboutInteractive />
      <Footer />
      <Chatbot />
    </div>
  );
}
