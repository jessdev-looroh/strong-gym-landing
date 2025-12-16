import GymLandingPage from "./components/GymLandingPage";
import { MobileMenuOverlay } from "./components/navigation/MobileMenuOverlay";

export const App = () => {
  return (
    <body className="text-white text-lg not-italic normal-nums font-normal accent-auto bg-black box-border caret-transparent block tracking-[normal] leading-[29px] list-outside list-disc min-h-full pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-industry">
      <div className="box-border caret-transparent before:accent-auto before:caret-transparent before:text-white before:table before:text-lg before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-[29px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-industry after:accent-auto after:caret-transparent after:clear-both after:text-white after:table after:text-lg after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-[29px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-industry"></div>
      <MobileMenuOverlay />
      <GymLandingPage />
    </body>
  );
};
