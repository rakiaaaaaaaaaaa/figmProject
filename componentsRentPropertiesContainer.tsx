import PropertCard from "propert-card";
import PropTypes from "prop-types";

const RentPropertiesContainer = ({ className = "" }) => {
  return (
    <div
      className={`self-stretch flex flex-row flex-wrap items-start justify-center text-left text-mini-5 text-gray-700 font-body-large-400 ${className}`}
    >
      <div className="flex-1 flex flex-row flex-wrap items-start justify-center gap-[8px]">
        <PropertCard
          propertyImage="/property-image@2x.png"
          ellipse1="/ellipse-1@2x.png"
        />
        <PropertCard
          propertyImage="/property-image@2x.png"
          ellipse1="/ellipse-1@2x.png"
        />
        <PropertCard
          propertyImage="/property-image@2x.png"
          ellipse1="/ellipse-1@2x.png"
        />
        <PropertCard
          propertyImage="/property-image@2x.png"
          ellipse1="/ellipse-1@2x.png"
        />
        <PropertCard
          propertyImage="/property-image@2x.png"
          ellipse1="/ellipse-1@2x.png"
        />
        <PropertCard
          propertyImage="/unsplashrlwe8f8anoc@2x.png"
          ellipse1="/ellipse-1@2x.png"
        />
        <PropertCard
          propertyImage="/property-image@2x.png"
          ellipse1="/ellipse-1@2x.png"
        />
        <PropertCard
          propertyImage="/property-image@2x.png"
          ellipse1="/ellipse-1@2x.png"
        />
      </div>
    </div>
  );
};

RentPropertiesContainer.propTypes = {
  className: PropTypes.string,
};

export default RentPropertiesContainer;
