import { useState } from "react";
import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
}

const WorkImage = (props: Props) => {
  const [isVideo, setIsVideo] = useState(false);
  const [video, setVideo] = useState("");
  const handleMouseEnter = async () => {
    if (props.video) {
      setIsVideo(true);
      const response = await fetch(`src/assets/${props.video}`);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      setVideo(blobUrl);
    }
  };

  return (
    <div className="work-image">
      <a
        className="work-image-in"
        href={props.link}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsVideo(false)}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor={"disable"}
      >
        <div className="work-browser-bar" aria-hidden="true">
          <span className="work-browser-dots">
            <i />
            <i />
            <i />
          </span>
          <span>Live product preview</span>
          <small>01 / Featured</small>
        </div>
        <div className="work-visual">
          {props.link && (
            <div className="work-link">
              <MdArrowOutward />
            </div>
          )}
          <img
            src={props.image}
            alt={props.alt}
            loading="lazy"
            decoding="async"
          />
          {isVideo && <video src={video} autoPlay muted playsInline loop />}
          <span className="work-image-shade" aria-hidden="true" />
          <span className="work-image-caption" aria-hidden="true">
            Explore project <MdArrowOutward />
          </span>
        </div>
      </a>
    </div>
  );
};

export default WorkImage;
