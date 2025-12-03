export const getDataByPathParams = (data, locationType, locationName) => {
  return data.filter((destination) => {
    return (
      destination[locationType].toLowerCase() === locationName.toLowerCase()
    );
  });
};
// *obj[look for key-val pair in obj which has this key]
