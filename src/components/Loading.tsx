import PortfolioIntro from "./intro/PortfolioIntro";

const Loading = ({
  percent,
  assetReady,
}: {
  percent: number;
  assetReady: boolean;
}) => <PortfolioIntro percent={percent} assetReady={assetReady} />;

export default Loading;
