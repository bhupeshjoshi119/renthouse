import { motion } from "framer-motion";
import { House } from "lucide-react"; // npm i lucide-react

const AnimatedHouse = () => {
  return (
    <motion.div
      style={{ display: "inline-block", cursor: "pointer" }}
      whileHover={{ scale: 1.2, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <House size={48} color="#3b82f6" />
    </motion.div>
  );
};

export default AnimatedHouse;
