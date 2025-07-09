import LoginObjects from '../fixtures/page_objects/login.json';
import AddToCartObjects from '../fixtures/page_objects/addToCart.json';
import DashboardObjects from '../fixtures/page_objects/dashboard.json';
import CheckoutObjects from '../fixtures/page_objects/checkout.json';
import MyAccountObjects from '../fixtures/page_objects/myAccount.json';
import PRObjects from '../fixtures/page_objects/passwordRecovery.json';
import PDPObjects from '../fixtures/page_objects/pdp.json';
import PLPObjects from '../fixtures/page_objects/plp.json';
import usersData from '../../cypress/fixtures/test_data/users.json';
import RegisterPageObjects from '../fixtures/page_objects/registerPage.json';
import dashboard from '../fixtures/test_data/dashboard.json';
import registerPage from '../pages/RegisterPage';
import SearchPageObjects from '../fixtures/page_objects/searchPage.json';
import ShippingObjects from '../fixtures/page_objects/shipping.json';
import ShoppingCartObjects from '../fixtures/page_objects/shoppingCart.json';
import WishlistObjects from '../fixtures/page_objects/wishlist.json';
import searchitems from '../fixtures/searchitems.json';


class DashboardPage {
    static clickEmailIcon() {
        cy.get(DashboardObjects.emailIcon).click()
    }

    // static userinfovisibilityverification() {
    //     cy.get(DashboardObjects.firstname).click().should('have.value', "Test");
    //     }

    static DashboardVisit() {
        cy.visit('/');
    }

    static newUSer_communityPoll_check() {
        registerPage.accessRegisterPage();
        registerPage.enterNames();
        const new_email = registerPage.generateRandomemail();
        cy.get(RegisterPageObjects.textbox_email).type(new_email);
        registerPage.enter_Password();
        registerPage.clickRegisterButton();
    }

    static Community_Poll_Options(optionText) {
        cy.get(DashboardObjects.community_poll_visible).should('be.visible');
        if (optionText === 'Excellent') {
            cy.get(DashboardObjects.comment_excellent_checkbox).check();
        } else if (optionText === 'Good') {
            cy.get(DashboardObjects.comment_good_checkbox).check();
        } else if (optionText === 'Poor') {
            cy.get(DashboardObjects.comment_poor_checkbox).check();
        } else if (optionText === 'Very bad') {
            cy.get(DashboardObjects.comment_verybad_checkbox).check();
        } else {
            cy.log('Invalid option selected');
        }
    }

    static VoteButtonClick() {
        cy.get(DashboardObjects.vote_button).click();
    }

    static giftCardProduct() {
        cy.get(DashboardObjects.gift_card_link).click();
        cy.get(DashboardObjects.gift_card_link_1).should('contain', '$5 Virtual Gift Card');
        cy.get(DashboardObjects.gift_card_link_2).should('contain', '$25 Virtual Gift Card');
        cy.get(DashboardObjects.gift_card_link_3).should('contain', '$50 Physical Gift Card');
        cy.get(DashboardObjects.gift_card_link_4).should('contain', '$100 Physical Gift Card');
    }

    static featureProduct_visible() {
        cy.get(DashboardObjects.featureproduct_section).should('be.visible');
    }

    static newsletterSubcription() {
        cy.get(DashboardObjects.newslettersub_button).click();
        cy.get(DashboardObjects.newsletter_errormessage).should('be.visible');
    }

    static clickOnLogoutButton() {
        cy.get(DashboardObjects.button_logout).click();
    }

    static itemAddToCart() {
        cy.get(DashboardObjects.add_to_cart_item).click();
        cy.get(DashboardObjects.recipent_name).type(dashboard.firstName);
        cy.get(DashboardObjects.recipent_email).type(dashboard.email);
        cy.get(DashboardObjects.sender_name).clear().type(dashboard.lastName);
        cy.get(DashboardObjects.sender_email).clear().type(dashboard.email);
    }


    static clickAddToCartbutton() {
        cy.get(DashboardObjects.add_to_cart_button).click();
    }

    static itemQuantity() {
        cy.get(DashboardObjects.cart_quantity, { timeout: 5000 })
            .should('not.have.text', '(0)')
            .then((num) => {
                cy.log('Items in cart: ' + num.text());
            });
    }

    static addToWishListbutton() {
        cy.get(DashboardObjects.add_to_wishlist).click();
    }

    static wishListQuantity() {
        cy.get(DashboardObjects.wishlist_quantity).then((wishlistElement) => {
            const quantity = wishlistElement.text();
            cy.log('Wishlist quantity: ' + quantity);
        });
    }

    static categorySectionVisible() {
        cy.get(DashboardObjects.category_heading).should('contain.text', "Categories");
    }

    static clickBooks() {
        cy.get(DashboardObjects.books).click();
        cy.get('h1').should('contain.text', "Books");
    }

    static clickComputers() {
        cy.get(DashboardObjects.computers).click();
        cy.get('h1').should('contain.text', "Computers");
    }

    static clickElectronics() {
        cy.get(DashboardObjects.electronics).click();
        cy.get('h1').should('contain.text', "Electronics");
    }

    static clickApparelShoes() {
        cy.get(DashboardObjects.apparel_shoes).click();
        cy.get('h1').should('contain.text', "Apparel & Shoes");
    }

    static clickDigitalDownloads() {
        cy.get(DashboardObjects.digital_downloads).click();
        cy.get('h1').should('contain.text', "Digital downloads");
    }

    static clickJewelry() {
        cy.get(DashboardObjects.jewelry).click();
        cy.get('h1').should('contain.text', "Jewelry");
    }

    static clickGiftCards() {
        cy.get(DashboardObjects.gift_cards).click();
        cy.get('h1').should('contain.text', "Gift Cards");
    }

    static verifywebLogoVisible() {
        cy.get(DashboardObjects.website_header_logo).should('be.visible');
        cy.log("HeaderLogo is Visible");
    }

    static verifyBannerAdVisible() {
        cy.get(DashboardObjects.banner_ad).should('exist');
        cy.log("The Banner Ad Is shown");
    }

    static verifywebLogoVisibleClickable() {
        cy.get(DashboardObjects.website_header_logo).click();
    }

    static productAddedToCartMessage() {
        cy.get(DashboardObjects.shopping_cart_message).should('be.visible');
        cy.log("The product has been added to your shopping cart");
    }

    static verifywebLogoVisibleClickable() {
        cy.get(DashboardObjects.website_header_logo).click();
    }

    static userinfovisibilityverification() {
        cy.get(DashboardObjects.firstname).click().should('have.value', "Test");

        cy.get(DashboardObjects.lastname).should('have.value', "Test");
        cy.get(DashboardObjects.email).should("have.value", "Test45@gmail.com");
    }
    static verifyNewsletterSubscription() {
        cy.get(DashboardObjects.newsletter).type(usersData.username)
        cy.get(DashboardObjects.newsLetterSubscribeButton).click()
    }
    static newsletterverification() {
        cy.get(DashboardObjects.messageID).should('have.text', "Thank you for signing up! A verification email has been sent. We appreciate your interest.")
        cy.log("confirmation email has been sent but not recieved so passing it because the testcase was just to check the working of newsletter")
    }
    static visitingProducts() {
        cy.get(DashboardObjects.categoryBooks).click()
        cy.get(DashboardObjects.bookName).click()
        //computers
        cy.get(DashboardObjects.categoryComputers).click();
        //notebook
        cy.get(DashboardObjects.noteBook).click()
        //  cy.get(DashboardObjects.firstnotebook).click()
    }
    static recentlyviewedrpoductsverfification() {
        cy.get(DashboardObjects.demoTricentisLogo).click()
        cy.get(DashboardObjects.RecentlyViewedProduct).should('be.visible')
    }
    static verifymanufacturerdetails() {
        cy.get(DashboardObjects.itemforverifyingmanucturer).click()
        cy.get(DashboardObjects.manufacturerLink).click()
        cy.get(DashboardObjects.manufacturerHeading).should('be.visible')
    }
    static verifypopulartags() {
        cy.get(DashboardObjects.popularTagsblock).first().click()
        cy.url().should('include', 'producttag')
        cy.go('back');
        cy.get(DashboardObjects.popularTagsblock).eq(1).click()
        cy.url().should('include', 'producttag')
        cy.go('back');
        cy.get(DashboardObjects.popularTagsblock).eq(2).click()
        cy.url().should('include', 'producttag')
        cy.go('back');
        cy.get(DashboardObjects.popularTagsblock).eq(3).click()
        cy.url().should('include', 'producttag')
        cy.go('back');
        cy.get(DashboardObjects.popularTagsblock).eq(4).click()
        cy.url().should('include', 'producttag')
        cy.go('back');
        cy.get(DashboardObjects.popularTagsblock).eq(5).click()
        cy.url().should('include', 'producttag')
        cy.go('back');
    }
    static verifyInformationfooterlink() {
        cy.get(DashboardObjects.informationboxonfooter).first().click()
        cy.url().should('include', '/sitemap')
        cy.go('back');
        cy.get(DashboardObjects.informationboxonfooter).eq(1).click()
        cy.url().should('include', '/shipping-returns')
        cy.go('back');
        cy.get(DashboardObjects.informationboxonfooter).eq(2).click()
        cy.url().should('include', '/privacy-policy')
        cy.go('back');
        cy.get(DashboardObjects.informationboxonfooter).eq(3).click()
        cy.url().should('include', '/conditions-of-use')
        cy.go('back');
        cy.get(DashboardObjects.informationboxonfooter).eq(4).click()
        cy.url().should('include', '/about-us')
        cy.go('back');
        cy.get(DashboardObjects.informationboxonfooter).eq(5).click()
        cy.url().should('include', '/contactus')
        cy.go('back');
    }
    static verifyCustomerServicefooterlink() {
        cy.get(DashboardObjects.customerServiceFooterLink).eq(0).should('be.visible').click()
        cy.url().should('include', '/search')
        cy.go('back');
        cy.get(DashboardObjects.customerServiceFooterLink).eq(1).should('be.visible').click()
        cy.url().should('include', '/news')
        cy.go('back');
        cy.get(DashboardObjects.customerServiceFooterLink).eq(2).should('be.visible').click()
        cy.url().should('include', '/blog')
        cy.go('back');
        cy.get(DashboardObjects.customerServiceFooterLink).eq(3).should('be.visible').click()
        cy.url().should('include', '/recentlyviewedproducts')
        cy.go('back');
        cy.get(DashboardObjects.customerServiceFooterLink).eq(4).should('be.visible').click()
        cy.url().should('include', '/compareproducts')
        cy.go('back');
        cy.get(DashboardObjects.customerServiceFooterLink).eq(5).should('be.visible').click()
        cy.url().should('include', '/newproducts')
        cy.go('back');
    }
    static verifymyAccountFooterLink() {
        cy.get(DashboardObjects.myAccountFooterLink).eq(0).should('be.visible').click()
        cy.url().should('include', '/info')
        cy.go('back');
        cy.get(DashboardObjects.myAccountFooterLink).eq(1).should('be.visible').click()
        cy.url().should('include', '/orders')
        cy.go('back');
        cy.get(DashboardObjects.myAccountFooterLink).eq(2).should('be.visible').click()
        cy.url().should('include', '/addresses')
        cy.go('back');
        cy.get(DashboardObjects.myAccountFooterLink).eq(3).should('be.visible').click()
        cy.url().should('include', '/cart')
        cy.go('back');
        cy.get(DashboardObjects.myAccountFooterLink).eq(4).should('be.visible').click()
        cy.url().should('include', '/wishlist')
        cy.go('back');
    }
    static verifyfollowusFooterLink() {
        cy.get(DashboardObjects.followUsFooterLink).eq(0).should('be.visible').click()
        cy.url().should('include', 'facebook')
        cy.go('back');
        cy.get(DashboardObjects.followUsFooterLink).eq(1).should('be.visible').click()
        cy.url().should('include', 'twitter')
        cy.go('back');
        cy.get(DashboardObjects.followUsFooterLink).eq(2).should('be.visible').click()
        cy.url().should('include', 'rss')
        cy.go('back');
        cy.get(DashboardObjects.followUsFooterLink).eq(3).should('be.visible').click()
        cy.url().should('include', 'youtube')
        cy.go('back');
        cy.get(DashboardObjects.followUsFooterLink).eq(4).should('be.visible').click()
        cy.url().should('include', 'plus.google')
        cy.go('back');
    }


    // Scenario 3 implementation
    static selectedItem;

    static selectRandomItem() {
        const categoryKeys = Object.keys(searchitems);
        const randomCategoryKey = categoryKeys[Math.floor(Math.random() * categoryKeys.length)];
        const category = searchitems[randomCategoryKey];

        let allItems = [];

        if (category.items) {
            allItems = category.items;
        } else if (category.subcategories) {
            allItems = Object.values(category.subcategories).flat();
        }

        const randomIndex = Math.floor(Math.random() * allItems.length);
        DashboardPage.selectedItem = allItems[randomIndex];

        cy.log(`Selected category: ${randomCategoryKey}`);
        cy.log(`Randomly selected item: ${DashboardPage.selectedItem}`);
    }

    static searchItem(itemName) {
        cy.get('input[id="small-searchterms"]').clear().type(itemName);
        cy.get('input[value="Search"]').click();

        cy.get('.product-item a').contains(itemName).then(($link) => {
            if ($link.length === 0) {
                cy.log(`No results found for "${itemName}"`);
                return;
            }
            cy.wrap($link).click();
            cy.log(`Navigated to PDP for "${itemName}"`);
        });
    }

    static addItemToCart(itemName) {
        return cy.get('body').then(($body) => {
            if ($body.find('input[id^="add-to-cart-button-"]').length > 0) {
                const $btn = $body.find('input[id^="add-to-cart-button-"]');
                cy.wrap($btn).click();
                return cy.get('.bar-notification.success')
                    .should('contain.text', 'The product has been added')
                    .then(() => {
                        cy.log(`"${itemName}" added to cart.`);
                        return cy.wrap(true);
                    });
            } else {
                cy.log(`"${itemName}" has no Add to Cart button. Skipping add-to-cart.`);
                return cy.wrap(false);
            }
        });
    }

    static verifyItemInCart(expectedItem) {
        cy.visit('https://demowebshop.tricentis.com/cart');
        cy.get('.cart').first().should('contain.text', expectedItem);
        cy.log(`Item "${expectedItem}" is present in the cart.`);
    }
}
export default DashboardPage;
