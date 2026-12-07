export const categories = ['Employment', 'Healthcare', 'Legal', 'Language learning', 'ID & basic needs'] as const;
export type Category = (typeof categories)[number];
type Resource = {
  id: number; name: string; category: Category; borough: string;
  description: string; source: string; url: string;
};
export const resources: Resource[] = [
  {id:1,name:'Workforce1 Career Centers',category:'Employment',borough:'Citywide',description:'Free job search, interview preparation, and training. For NYC residents age 18 or older who are authorized to work in the U.S.',source:'ACCESS NYC',url:'https://access.nyc.gov/programs/workforce-1/'},
  {id:2,name:'NYPL Career Services',category:'Employment',borough:'Citywide / online',description:'Free career coaching, résumé and cover letter help, and job application support online and in person.',source:'Jobs NYC',url:'https://www.nyc.gov/employment/programs/nypl-career-services'},
  {id:3,name:'NYC Care',category:'Healthcare',borough:'Citywide',description:'Low- or no-cost care through NYC Health + Hospitals for eligible New Yorkers who cannot get or afford health insurance. Call 646-692-2273 to ask about enrollment.',source:'NYC Health + Hospitals',url:'https://www.nyccare.nyc/enroll/'},
  {id:4,name:'Immigration Legal Support Hotline',category:'Legal',borough:'Citywide',description:'Call 800-354-0365 for free, confidential information and referrals to immigration legal help. Check the official page for current hours.',source:'NYC Mayor’s Office of Immigrant Affairs',url:'https://www.nyc.gov/site/immigrants/legal-resources/moia-immigration-legal-support-hotline.page'},
  {id:5,name:'We Speak NYC',category:'Language learning',borough:'Citywide / online',description:'Free English conversation classes for learners age 16 and older, with online and in-person options.',source:'ACCESS NYC',url:'https://access.nyc.gov/programs/we-speak-nyc/'},
  {id:6,name:'IDNYC',category:'ID & basic needs',borough:'Citywide',description:'A free NYC photo ID for residents age 10 and older, regardless of immigration status. Check required documents and book an enrollment appointment.',source:'ACCESS NYC',url:'https://access.nyc.gov/programs/idnyc/'},
  {id:7,name:'Community Food Connection',category:'ID & basic needs',borough:'Citywide',description:'Find free food at a food pantry or community kitchen. Check the listing for hours before going.',source:'ACCESS NYC',url:'https://access.nyc.gov/programs/emergency-food-assistance/'},
];
export const sourcesChecked = 'December 7, 2026';
