export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center">

        
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold text-sky-400">
            Club Robotique & IoT
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            FSBM - Université Hassan II
          </p>
        </div>

       
        <div className="mt-6 md:mt-0 text-center md:text-right">
          <p className="text-gray-300">
            📧 riot.fsbm@gmail.com
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Casablanca, Maroc
          </p>
        </div>

      </div>


      <div className="border-t border-gray-700 text-center py-4 text-gray-500 text-sm">
        © {new Date().getFullYear()} CRIoT FSBM. All rights reserved.
      </div>
    </footer>
  );
}