import type { NextPage } from "next";
import Head from "next/head";
import { HomeView } from "../views";

const Home: NextPage = (props) => {
  return (
    <div>
      <Head>
        <title>RaffluxNet (RFX)</title>
        <meta
          name="description"
          content="RaffluxNet (RFX)"
        />
      </Head>
      <HomeView />
    </div>
  );
};

export default Home;
