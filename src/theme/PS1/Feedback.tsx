"use client";
import { useContent } from "@/context/ContentContext";
import FeedbackImage from "@/theme/PS1/components/FeedbackImage";
import FeedbackText from "@/theme/PS1/components/FeedbackText";
import FeedbackVideo from "@/theme/PS1/components/FeedbackVideo";

const Feedback = () => {
  const { feedbacks } = useContent();

  const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };

  const getItemWidth = (item) => {
    if (item.type === "text") {
      return 160;
    } else if (item.type === "image") {
      return 256;
    } else if (item.type === "video") {
      return 320;
    }
    return 0;
  };

  const splitIntoColumns = (
    shuffledArray,
    maxColumns = 4,
    maxColumnWidth = 1120,
    maxGap = 150
  ) => {
    const columns = Array.from({ length: maxColumns }, () => []);
    const columnWidths = Array.from({ length: maxColumns }, () => 0);

    let currentColumnIndex = 0;

    shuffledArray.forEach((item) => {
      const itemWidth = getItemWidth(item);
      let smallestColumnIndex = columnWidths.indexOf(Math.min(...columnWidths));

      if (columnWidths[smallestColumnIndex] + itemWidth <= maxColumnWidth) {
        columns[smallestColumnIndex].push(item);
        columnWidths[smallestColumnIndex] += itemWidth;
      } else {
        let columnDiff = Math.max(...columnWidths) - Math.min(...columnWidths);

        if (columnDiff > maxGap) {
          currentColumnIndex = columnWidths.indexOf(Math.min(...columnWidths));
        } else {
          currentColumnIndex = smallestColumnIndex;
        }

        columns[currentColumnIndex].push(item);
        columnWidths[currentColumnIndex] += itemWidth;
      }
    });

    return columns.filter((col) => col.length > 0);
  };

  const shuffledFeedbacks = shuffleArray(feedbacks);
  const columns = splitIntoColumns(shuffledFeedbacks);

  return (
    <section className="xl:px-72 lg:px-42 md:px-20 px-6 my-12">
      {/* <p className="text-xl text-primary">Wall of love</p> */ }
      <div className="flex flex-row gap-4 md:gap-6 lg:gap-8 justify-center items-center">
        {columns.map((column, index) => (
          <div key={index} className="flex flex-col gap-4 md:gap-6 lg:gap-8">
            {column.map((item, idx) => {
              if (item.type === "text") {
                return (
                  <FeedbackText
                    key={idx}
                    name={item.name}
                    text={item.text}
                    pfp_image={item.media.pfp}
                  />
                );
              } else if (item.type === "image") {
                return (
                  <FeedbackImage
                    key={idx}
                    name={item.name}
                    text={item.text}
                    image_url={item.media.url}
                    pfp_image={item.media.pfp}
                  />
                );
              } else if (item.type === "video") {
                return (
                  <FeedbackVideo
                    key={idx}
                    text={item.text}
                    video_url={item.media.url}
                  />
                );
              }
              return null;
            })}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Feedback;
