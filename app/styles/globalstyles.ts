// styles/globalStyles.ts
import { Dimensions, Platform, StyleSheet } from 'react-native';

const { height, width } = Dimensions.get('window');

// Define common constants for responsive design
const ANDROID_WIDTH = 360;
const ANDROID_HEIGHT = 800;

const globalStyles = StyleSheet.create({
  // --- Layout & Container Styles ---
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  androidWrapper: {
    width: 390,
    maxWidth: '100%',
    height: height,
    position: 'relative',
  },
  androidFrame: { // Used in login, signup, index
    flex: 1,
    width: Platform.OS === 'web' ? ANDROID_WIDTH : '100%',
    height: Platform.OS === 'web' ? ANDROID_HEIGHT : '100%',
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    zIndex: 5,
    paddingHorizontal: 25,
  },
  outerWrapper: { // Used in login, signup, index
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // --- Header Styles ---
  header: {
    height: height * 0.1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    zIndex: 1,
    width: '100%',
  },
  headerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: 0.5,
  },

  // --- Text Input Styles ---
  input: {
    width: '100%',
    height: 50,
    // Corrected: Removed duplicate backgroundColor. Using common translucent.
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 16,
    color: '#fff',
    marginBottom: 15,
    zIndex: 3,
  },
  inputFocused: {
    borderColor: '#ffcc00',
  },
  errorBorder: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    alignSelf: 'flex-start',
    marginBottom: 12,
    marginTop: -10,
  },
  floatingLabel: {
    position: 'absolute',
    top: -10,
    left: 14,
    backgroundColor: '#000',
    color: '#ffcc00',
    paddingHorizontal: 4,
    fontSize: 13,
    zIndex: 10,
  },
  inputContainer: {
    width: '100%',
    position: 'relative',
    marginBottom: 24,
  },

  // --- Button Styles ---
  button: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.03)',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fff',
    marginTop: 10,
  },
  buttonPressed: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    transform: [{ scale: 0.97 }],
    borderColor: '#ffcc00',
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
  loginBtn: {
    width: '100%',
    height: 50,
    backgroundColor: 'transparent',
    borderColor: '#FFD700',
    borderWidth: 1,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
    zIndex: 3,
  },
  loginText: {
    color: '#FFD700',
    fontWeight: '600',
  },
  forgotBtn: {
    alignSelf: 'flex-start',
    marginBottom: 25,
  },
  forgot: {
    color: '#ccc',
    fontSize: 13,
  },

  // --- Branding/Title Styles ---
  title: {
    fontSize: 44,
    color: '#ccc',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: 1,
    zIndex: 3,
  },
  highlight: {
    color: '#FFD700',
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'right',
    alignSelf: 'flex-end',
    paddingRight: 20,
    marginBottom: 30,
    paddingLeft: 109,
    zIndex: 3,
  },
  welcome: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 20,
  },
  headerTextStart: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 20,
    zIndex: 3,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    zIndex: 3,
  },

  // --- Gradient Shadow Styles ---
  rightShadow: {
    position: 'absolute',
    right: 0,
    top: height * 0.15,
    width: 220, // Common width across trainer-reg, logout, client
    height: height * 0.7, // Common height
    borderTopLeftRadius: 1000,
    borderBottomLeftRadius: 1000,
    opacity: 3.55, // Common opacity for these shadows
    zIndex: 0,
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  topFade: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: 180,
    height: 300,
    zIndex: 1,
  },
  bottomFade: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 180,
    height: 300,
    zIndex: 1,
  },

  // --- Password Input Styles ---
  passwordContainer: {
    width: '100%',
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#666',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: 'transparent',
    zIndex: 3,
  },
  passwordInput: {
    flex: 1,
    color: '#fff',
    height: '100%',
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  iconWrapper: {
    padding: 5,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },

  // --- Signup/Login Row Styles ---
  signupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 3,
  },
  signupText: {
    color: '#aaa',
    fontSize: 13,
  },
  signupLink: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },

  // --- Side Menu Styles (Home, Trainer, Logout, Client) ---
  sideMenu: {
    position: 'absolute',
    top: height * 0.1,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.85)',
    width: 300,
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    zIndex: 10,
  },
  menuItem: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginBottom: 12,
    borderRadius: 10,
  },
  menuItemText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  menuItemTextActive: {
    color: '#cd7f32',
  },

  // --- Tab Navigation Styles (Home, Trainer, Client) ---
  tabs: {
    height: height * 0.075,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    paddingBottom: 8, // Common padding
    borderBottomWidth: 1, // Common border width
    borderBottomColor: '#333', // Common border color
    zIndex: 1,
  },
  tabText: {
    fontSize: 15,
    color: '#aaa',
    fontWeight: '400',
  },
  activeTab: {
    color: '#fff',
    fontWeight: '600',
    borderBottomWidth: 2,
    borderBottomColor: '#ffb300',
    paddingBottom: 4,
  },

  // --- Card Styles (Home, Trainer, TrainerAssignment, TrainerViewDetails, Client) ---
  cardContainer: {
    paddingVertical: 20,
    paddingBottom: 50,
    alignItems: 'center',
    zIndex: 1,
  },
  cardWrapper: {
    width: '85%',
    borderRadius: 18,
    marginVertical: 25,
    zIndex: 10,
  },
  cardContent: { // Specific to Home dashboard cards
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 26,
    borderRadius: 16,
    borderColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    width: '100%',
    zIndex: 11,
  },
  cardLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  cardRight: { // Specific to Home dashboard cards
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTop: { // Specific to Home dashboard cards
    color: '#ccc',
    fontSize: 14,
    marginBottom: 14,
  },
  cardInfo: { // Specific to Home dashboard cards
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  cardLabel: { // Specific to Home dashboard cards
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  cardEmail: { // Specific to Home dashboard cards
    color: '#aaa',
    fontSize: 12,
  },
  cardHovered: {
    transform: [{ scale: 1.03 }],
    shadowColor: '#ffb300',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 20,
  },
  cardPressed: {
    transform: [{ scale: 0.97 }],
    shadowColor: '#ffb300',
    shadowOpacity: 0.4,
  },
  // New common card style for action cards (client, trainer, trainer-assign, trainer-view-details)
  card: {
    height: 65,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    paddingHorizontal: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  cardText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  icon: {
    marginRight: 12,
  },
  clientName: {
    color: '#fff',
    fontSize: 16,
  },
  subText: {
    color: '#ccc',
    fontSize: 13,
    marginTop: 4,
  },


  // --- Search Bar Styles (TrainerAssignment, TrainerViewDetails) ---
  searchBarFloating: {
    position: 'absolute',
    top: 66,
    right: 120,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#555',
    borderRadius: 8,
    paddingHorizontal: 10,
    width: 200,
    height: 38,
    backgroundColor: '#111',
    zIndex: 10,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    paddingVertical: 0,
    paddingHorizontal: 0,
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  list: { // For FlatList content container
    alignItems: 'center',
    paddingVertical: 20,
    paddingBottom: 80,
  },


  // --- Modal Styles (TrainerAssignment, TrainerViewDetails, NewRegistration) ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    borderRadius: 12,
    padding: 20,
    width: '70%',
    maxWidth: 300,
    maxHeight: '40%',
  },
  modalItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#444',
  },
  modalText: {
    color: '#fff',
    fontSize: 16,
  },
  dropdownField: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  dropdownText: {
    color: '#fff',
    fontSize: 16
  },
  dropdownPlaceholder: {
    color: '#aaa',
    fontSize: 16
  },

  // --- Switch Styles (NewRegistration) ---
  switchWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    marginBottom: 24,
  },
  switchLabel: {
    color: '#aaa',
    fontSize: 16,
  },

  // --- Logout Screen Specific Styles ---
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoutTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 12,
  },
  logoutSubtitle: {
    color: '#aaa',
    fontSize: 16,
    marginBottom: 40,
    textAlign: 'center',
  },
  logoutButton: {
    backgroundColor: '#b87333',
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  logoutButtonPressed: {
    opacity: 0.8,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default globalStyles;