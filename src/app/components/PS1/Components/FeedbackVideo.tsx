const FeedbackVideo = ({ text }) => {
    return (
      <div className="w-48 h-80 bg-primary rounded-lg">
        <div className="p-4 flex flex-col gap-4 h-full justify-end">
          <hr className="w-[60%]" />
          <p className="text-xs">{text}</p>
        </div>
      </div>
    );
  };
  
  export default FeedbackVideo;
  