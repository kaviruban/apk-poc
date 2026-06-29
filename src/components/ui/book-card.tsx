import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { Colors } from "../../theme/colors";
// import { BookCardMenu } from "./book-card-menu";

type BookCardProps = {
  title: string;
  author: string;
  price: number;
  rating?: number;
  badge?: string | null;
  bookImage: string;
  bookId: number;
  onWishlistToggle?: (bookId: Number, isInWishlist: boolean) => void;
  isVariantTwo?: boolean;
  onBookAdded?: (collectionName: string, collectionId: string) => void;
};

export const BookCard: React.FC<BookCardProps> = ({
  title,
  author,
  price,
  rating,
  bookImage,
  badge,
  bookId,
  onWishlistToggle,
  isVariantTwo,
  onBookAdded,
}) => {
  const [showKebabMenu, setShowKebabMenu] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const truncateText = (text: string = "", maxLength: number = 14): string => {
    if (!text) return "";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const handleKebabClick = () => {
    setShowKebabMenu((prev) => !prev);
  };

  const handleRemoveFromWishlist = () => {
    onWishlistToggle?.(bookId, false);
  };

  const bookData = {
    id: String(bookId),
    title: title,
    author: author,
    price: price,
    bookImage: bookImage,
  };

  return (
    <View style={styles.container}>
      {/* Image container */}
      <LinearGradient
        // 180deg translates to top-to-bottom coordinates
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        // Your CSS colors mapped sequentially
        colors={["#f9f9f9", "#ededed"]}
        // Corresponds to your 0% and 100% stops
        locations={[0, 1]}
        style={styles.imageContainer}
      >
        <View style={styles.imageContainer}>
          <Image
            style={styles.bookImage}
            source={
              typeof bookImage === "string" ? { uri: bookImage } : bookImage
            }
            resizeMode="contain"
          />

          {badge && (
            <LinearGradient
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              colors={["#EBC966", "#C39618"]}
              style={styles.badgeContainer}
            >
              <View style={styles.badgeInner}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            </LinearGradient>
          )}

          {!isVariantTwo && (
            <TouchableOpacity
              style={styles.wishlistButton}
              onPress={() => {}}
              aria-label="Add to wishlist"
            />
          )}

          {isVariantTwo && (
            <TouchableOpacity
              style={styles.kebabButton}
              onPress={handleKebabClick}
              aria-label="More options"
            />
          )}

          {/* Kebab context menu */}
          {/* {isVariantTwo && showKebabMenu && (
            <BookCardMenu
              onClose={() => setShowKebabMenu(false)}
              onRemoveFromWishlist={handleRemoveFromWishlist}
              onShare={() => {}}
              book={bookData}
              onBookAdded={onBookAdded}
            />
          )} */}
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.title}>{truncateText(title)}</Text>
          <Text style={styles.author}>{truncateText(author)}</Text>
          <Text style={styles.price}>₹{price}</Text>
        </View>
      </LinearGradient>

      {/* Toast notification */}
      {showToast && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toastMessage}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 148, // w-37 ≈ 148px
    flexDirection: "column",
    gap: 12,
  },
  imageContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    overflow: "visible",
    borderRadius: 8,
    backgroundColor: Colors.subtleGray,
    padding: 16,
  },
  bookImage: {
    width: 120,
    height: 120,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3.245 },
    shadowOpacity: 0.3,
    shadowRadius: 1.622,
    elevation: 4,
  },
  badgeContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 1,
  },
  badgeInner: {
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: Colors.tintedOrange,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
    color: Colors.offBlack,
    textTransform: "uppercase",
  },
  wishlistButton: {
    position: "absolute",
    right: 8,
    bottom: 8,
    zIndex: 10,
    borderRadius: 999,
    padding: 6,
  },
  kebabButton: {
    position: "absolute",
    top: 8,
    right: 8,
    zIndex: 10,
    backgroundColor: "#rgba(0,0,0,0.5)",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 999,
    padding: 6,
  },
  detailsContainer: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
  author: {
    fontSize: 14,
    fontWeight: "400",
    color: "#666",
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
  toast: {
    position: "absolute",
    bottom: 80,
    left: "50%",
    transform: [{ translateX: -50 }],
    zIndex: 50,
    backgroundColor: "#333",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  toastText: {
    color: "#fff",
    fontSize: 14,
  },
});
