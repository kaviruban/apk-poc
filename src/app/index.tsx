import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ImageSourcePropType,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Colors } from "@/theme/colors";
import { bookCategories, bookDetails } from "@/utils/data";

import { ChevronDownIcon } from "@/assets/icons/chevron-down";
import { ChevronRightIcon } from "@/assets/icons/chevron-right";
import { XstoreFairIcon } from "@/assets/icons/xstore-icons/xstore-fair-icon";
import { XstoreSaveBooksIcon } from "@/assets/icons/xstore-icons/xstore-save-books-icon";
// import { AdCarousel } from "@/components/ad-carousel";

import { BookCard } from "@/components/ui/book-card";
import { FilterPills } from "@/components/ui/filter-pills";
import { ModesData } from "@/utils/data";
// import { DisplayFairs, Fair } from "./display-fairs";
// import { XstoreSuggestionCarousel } from "@/components/Ui/xstore-suggestion-carousel";

// Images
const FairImage = require("../../assets/images/xstoreImages/fair-image.png");
const XstoreFooterImage = require("../../assets/images/xstoreImages/xstore-footer-image.png");

interface Fair {
  id: number;
  name: string;
  image: ImageSourcePropType;
}

const { width: screenWidth } = Dimensions.get("window");

const HomeXstore: React.FC = () => {
  // const { colors, typography } = useTheme();
  const FooterData: string[] = ["Top Rated", "Biographies", "Kids"];

  const [showFairSheet, setShowFairSheet] = useState(false);

  const handleBookClick = (bookId: number) => {
    const completeBookDetails = bookDetails[bookId];
    // router.push({
    //   pathname: `/xstore/book/${bookId}`,
    //   params: { book: JSON.stringify(completeBookDetails) },
    // });
  };

  const handleSelectFair = (fair: Fair) => {
    // router.push(`/xstore/fair/${fair.id}`);
  };

  const handleGoToCart = () => {
    // router.push('/xstore/cart');
  };

  // Get fairs once for reuse
  const faisModeData = ModesData.find((m) => m.label.toLowerCase() === "fairs");
  const fairs: Fair[] =
    faisModeData?.fairs?.map((f: any) => ({
      id: f.id,
      name: f.name,
      image: f.image ?? FairImage,
    })) ?? [];

  // Up to 3 images to show in the collage
  const collageImages = fairs.slice(0, 3);

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      {/* Header Section */}
      <LinearGradient
        colors={["#DEDAFF", Colors.white]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.modesContainer}>
            {ModesData.map((mode, id) => (
              <View key={id} style={styles.modeWrapper}>
                {mode.label.toLowerCase() === "xstore" && (
                  <LinearGradient
                    colors={[Colors.vividViolet, "#8071F7"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.xstoreButton}
                  >
                    <XstoreSaveBooksIcon
                      width={24}
                      height={24}
                      color={Colors.white}
                    />
                    <Text
                      style={[
                        styles.xstoreButtonText,
                        // { fontFamily: typography.fonts.xstoreSans },
                      ]}
                    >
                      {mode.label}
                    </Text>
                  </LinearGradient>
                )}

                {mode.label.toLowerCase() === "fairs" && fairs.length > 0 && (
                  <>
                    {/* Single Fair View */}
                    {fairs.length === 1 && (
                      <TouchableOpacity style={styles.singleFairButton}>
                        <XstoreFairIcon
                          width={24}
                          height={24}
                          color={Colors.dravitGrey}
                        />
                        <Text
                          style={[
                            styles.singleFairText,
                            {
                              // fontFamily: typography.fonts.xstoreSans,
                              color: Colors.dravitGrey,
                            },
                          ]}
                        >
                          {fairs[0].name}
                        </Text>
                      </TouchableOpacity>
                    )}

                    {/* Multiple Fairs View — merged collage */}
                    {fairs.length > 1 && (
                      <TouchableOpacity
                        style={styles.multipleFairButton}
                        onPress={() => setShowFairSheet(true)}
                      >
                        {/* Single merged collage rectangle */}
                        <View style={styles.collageContainer}>
                          <View style={styles.collageRow}>
                            {/* First image takes ~50% width */}
                            <View style={styles.collageFirstImage}>
                              <Image
                                source={collageImages[0]?.image}
                                style={styles.collageImage}
                                resizeMode="cover"
                              />
                            </View>
                            {/* Right column: remaining images stacked */}
                            <View style={styles.collageRightColumn}>
                              {collageImages.slice(1).map((fair) => (
                                <View
                                  key={fair.id}
                                  style={styles.collageRightImage}
                                >
                                  <Image
                                    source={fair.image}
                                    style={styles.collageImage}
                                    resizeMode="cover"
                                  />
                                </View>
                              ))}
                            </View>
                          </View>
                        </View>

                        {/* Label + chevron */}
                        <View style={styles.fairLabelContainer}>
                          <Text
                            style={[
                              styles.fairLabelText,
                              {
                                // fontFamily: typography.fonts.xstoreSans,
                                color: Colors.dravitGrey,
                              },
                            ]}
                          >
                            {fairs.length} Fairs Happening Now
                          </Text>
                          <ChevronDownIcon
                            width={20}
                            height={20}
                            color={Colors.dravitGrey}
                          />
                        </View>
                      </TouchableOpacity>
                    )}
                  </>
                )}
              </View>
            ))}
          </View>
          <TouchableOpacity
            style={[
              styles.cartButton,
              { backgroundColor: Colors.lavenderBlue },
            ]}
            onPress={handleGoToCart}
          >
            <XstoreSaveBooksIcon width={24} height={24} />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Suggestion Carousel */}
      <View style={styles.carouselContainer}>
        {/* <XstoreSuggestionCarousel /> */}
      </View>

      {/* Book Categories */}
      <View style={styles.bookCategoriesContainer}>
        {bookCategories.map((category, index) => (
          <View key={index} style={styles.categorySection}>
            <View style={styles.categoryHeader}>
              <View style={styles.categoryTitleWrapper}>
                <Text
                  style={[
                    styles.categoryTitle,
                    {
                      // fontFamily: typography.fonts.xstoreSans,
                      color: Colors.eerieBlack,
                    },
                  ]}
                >
                  {category.category}
                </Text>
              </View>
              <TouchableOpacity style={styles.chevronButton}>
                <ChevronRightIcon />
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.booksScrollContent}
            >
              {category.books.map((book) => (
                <TouchableOpacity
                  key={book.bookId}
                  onPress={() => handleBookClick(book.bookId)}
                  style={styles.bookCardWrapper}
                >
                  <BookCard
                    title={book.bookName}
                    author={book.authorName}
                    price={book.price}
                    rating={bookDetails[book.bookId]?.rating || 0}
                    bookId={book.bookId}
                    badge={bookDetails[book.bookId]?.badge || ""}
                    bookImage={book.imageUrl}
                    onWishlistToggle={() => {}}
                    isVariantTwo={false}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        ))}
      </View>

      {/* Browse Genres */}
      <View style={styles.genresSection}>
        <Text
          style={[
            styles.genresTitle,
            {
              // fontFamily: typography.fonts.xstoreSans,
              color: Colors.eerieBlack,
            },
          ]}
        >
          Browse Genres
        </Text>
        <FilterPills
          isVariantOne={true}
          pillsData={[
            "❤️ Romance",
            "👩‍🚀 Science Fiction",
            "🏛️ Historical",
            "🔮 Fantasy",
            "👻 Horror",
          ]}
        />
      </View>

      {/* Ad Carousel */}
      {/* <AdCarousel isVariantTwo /> */}

      {/* Footer */}
      <View style={styles.footer}>
        <Image source={XstoreFooterImage} style={styles.footerImage} />
        <Text
          style={[
            styles.footerText,
            {
              // fontFamily: typography.fonts.xstoreHeading,
              color: Colors.black,
            },
          ]}
        >
          Every reader finds their next story.
        </Text>
        <View style={styles.footerButtons}>
          {FooterData.map((category) => (
            <View
              key={category}
              style={[styles.footerButton, { borderColor: Colors.vividViolet }]}
            >
              <Text
                style={[
                  styles.footerButtonText,
                  {
                    // fontFamily: typography.fonts.xstoreSans,
                    color: Colors.vividViolet,
                  },
                ]}
              >
                {category}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Select Fair Bottom Sheet */}
      {/* <DisplayFairs
        isOpen={showFairSheet}
        onClose={() => setShowFairSheet(false)}
        fairs={fairs}
        onSelectFair={handleSelectFair}
      /> */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  modesContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: 16,
  },
  modeWrapper: {
    flexDirection: "row",
    gap: 16,
  },
  xstoreButton: {
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.silverGrey,
    padding: 12,
  },
  xstoreButtonText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    letterSpacing: -0.15,
    color: Colors.white,
  },
  singleFairButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.silverGrey,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  singleFairText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
    letterSpacing: -0.15,
  },
  multipleFairButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.silverGrey,
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  collageContainer: {
    borderRadius: 12,
    overflow: "hidden",
    width: 80,
    height: 52,
    flexShrink: 0,
  },
  collageRow: {
    flexDirection: "row",
    width: "100%",
    height: "100%",
  },
  collageFirstImage: {
    width: "50%",
    height: "100%",
  },
  collageRightColumn: {
    width: "50%",
    height: "100%",
    gap: 1,
  },
  collageRightImage: {
    flex: 1,
    overflow: "hidden",
  },
  collageImage: {
    width: "100%",
    height: "100%",
  },
  fairLabelContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 4,
  },
  fairLabelText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
    letterSpacing: -0.15,
  },
  cartButton: {
    borderRadius: 100,
    padding: 8,
    marginLeft: 12,
  },
  carouselContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  },
  bookCategoriesContainer: {
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  categorySection: {
    marginBottom: 20,
  },
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  categoryTitleWrapper: {
    width: "50%",
  },
  categoryTitle: {
    fontSize: 18,
    lineHeight: 20,
    fontWeight: "600",
  },
  chevronButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  booksScrollContent: {
    gap: 16,
    paddingRight: 16,
  },
  bookCardWrapper: {
    marginRight: 16,
  },
  genresSection: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  genresTitle: {
    fontSize: 18,
    lineHeight: 20,
    fontWeight: "600",
    marginBottom: 16,
  },
  footer: {
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    marginBottom: "10%",
    marginTop: 24,
  },
  footerImage: {
    width: 80,
    height: 80,
  },
  footerText: {
    fontSize: 20,
    lineHeight: 24,
    fontWeight: "700",
    textAlign: "center",
    opacity: 0.34,
  },
  footerButtons: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
  },
  footerButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  footerButtonText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
    letterSpacing: -0.15,
  },
});

export default HomeXstore;
