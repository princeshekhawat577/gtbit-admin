"use client";

type Props = {
  image: string;
  onClose: () => void;
};

export default function ImageModal({
  image,
  onClose,
}: Props) {

  return (

    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6">

      <button
        onClick={onClose}
        className="absolute top-6 right-6 bg-red-600 px-5 py-2 rounded-xl font-bold"
      >
        Close
      </button>

      <img
        src={image}
        className="max-w-full max-h-full rounded-3xl"
      />

    </div>
  );
}