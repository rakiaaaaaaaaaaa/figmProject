import { Button } from "@mui/material";
import PropertyCard from "./property-card";
import PropTypes from "prop-types";

const PropertiesGridContainer = ({ className = "" }) => {
  return (
    <form
      className={`m-0 self-stretch flex flex-col items-center justify-start py-[86px] px-0 gap-[39px] ${className}`}
    >
      <div className="self-stretch flex flex-col items-center justify-start gap-[40px] max-w-[95%] md:pl-[60px] md:pr-[60px] md:box-border">
        <div className="w-[688px] flex flex-col items-center justify-start gap-[24px] max-w-[95%] lg:max-w-[95%] md:self-stretch md:w-auto">
          <div className="self-stretch relative text-21xl leading-[48px] font-semibold font-body-large-400 text-primary-800 text-center">
            Latest Properties of Rent
          </div>
          <div className="self-stretch relative text-xl leading-[28px] font-body-large-400 text-lightslategray text-center">
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices
            posuere cubilia curae; Proin sodales ultrices nulla blandit
            volutpat.
          </div>
        </div>
        <div className="self-stretch flex flex-row flex-wrap items-center justify-center py-0 px-2.5 gap-[32px]">
          <PropertyCard imageDimensions="/property-image@2x.png" />
          <PropertyCard imageDimensions="/property-image@2x.png" />
          <PropertyCard imageDimensions="/property-image@2x.png" />
          <PropertyCard imageDimensions="/property-image@2x.png" />
        </div>
      </div>
      <Button
        disableElevation
        color="primary"
        size="medium"
        variant="contained"
        sx={{ borderRadius: "0px 0px 0px 0px" }}
      >
        Load more listing
      </Button>
    </form>
  );
};

PropertiesGridContainer.propTypes = {
  className: PropTypes.string,
};

export default PropertiesGridContainer;
