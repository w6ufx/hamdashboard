const disableSetup = true;
const disableLdCfg = true;
var topBarCenterText = `W6UFX - DM13kl - Chris`;

// Grid layout
var layout_cols = 4;
var layout_rows = 3;

// Menu items
// Structure is as follows HTML Color code, Option, target URL, scaling 1=Original Size, side (optional, nothing is Left, "R" is Right)
// The values are [color code, menu text, target link, scale factor, side],
// add new lines following the structure for extra menu options. The comma at the end is important!
var aURL = [
  [
   "f3de21", 
   "SATS", "satellite.js"
  ],
  [
    "2196F3", 
    "Airport Delay", 
    "https://tracker.flightview.com/FVDelay/DelayMap.asp?custId=FVMobile&mapId=NAEntireIPhone2", "1.7"
  ],
  [
    "2196F3", 
    "Air Quality", 
    "https://map.purpleair.com/1/mAQI/a10/p604800/cCO#9.65/43.4007/-73.4936", "1"
  ],
  [
    "2196F3",
    "HamClock",
    "http://192.168.1.141:8081/live.html",
    "1",
  ],
  [
    "2196F3", 
    "DX CLUSTER", 
    "https://dxcluster.ha8tks.hu/map/", 
   "1"
  ],
  [
    "2196F3", 
    "Forecast",  
    "https://forecast.weather.gov/MapClick.php?lat=33.4759&lon=-117.111", 
    "1"
  ],
  [
    "2196F3", 
    "Launch", "https://www.spacelaunchschedule.com/category/ca", 
    "1",
  ],
  [
    "2196F3", 
    "Tsunami", 
    "https://www.tsunami.gov",
    "1",
  ],
  [
    "2196F3", 
    "QRZ", "https://www.qrz.com",
     "1",
  ],
  [
    "2196F3", 
    "Shipping", 
    "https://www.marinetraffic.com",
    "1",
  ],
  [
    "2196F3", 
    "Winlink", 
    "https://cms.winlink.org:444/maps/propagation.aspx", 
    "1",
  ],
  [
    "2196F3", 
    "Pico Balloons", 
    "https://amateur.sondehub.org/index.html?embed=1&hidelist=1&hidegraph=1&expandgraph=0#!mt=Mapnik&mz=5&qm=3d&mc=33.4759,-117.111", 
   "1"
  ],
  [
    "2196F3",
    "LIGHTNING",
    "https://map.blitzortung.org/#3.87/36.5/-89.41",
    "1",
    "R",
  ],
  [
    "2196F3", 
    "PISTAR", "http://pi-star.local/", "1.2"
  ],
  [
    "2196F3",
    "RADAR",
    "dark|https://weather.gc.ca/?layers=alert,radar&center=43.39961001,-78.53212031&zoom=6&alertTableFilterProv=ON",
    "1",
    "R"
  ],
  [
    "2196F3", "TIME.IS", "https://time.is/", "1", "R"
  ],
  [
    "2196F3",
    "WEATHER",
    "https://openweathermap.org/weathermap?basemap=map&cities=true&layer=temperature&lat=44.0157&lon=-79.4591&zoom=5",
    "1",
    "R",
  ],
  [
    "2196F3",
    "WINDS",
    "https://earth.nullschool.net/#current/wind/surface/level/orthographic=-78.79,44.09,3000",
    "1",
    "R",
  ],
  [
    "2196F3", 
    "Band Plan", 
    "https://kd4atw.org/wp-content/upload/2012/05/band_plan.png",
   "1.4",
   "R",
   ],
  [
    "2196F3",
    "SolarHam",
    "https://solarham.com/",
    "1",
    "R",
  ],
  [
    "2196F3",
    "AirCraft",
    "https://globe.adsbexchange.com/",
    "1",
    "R",
  ],
  [
    "FC9601",
    "SolarDash",
    "https://kn6ptq.com/solar.html",
    "1",
    "R",
  ],
  ];

// Dashboard items
// Structure is Title, Image Source URL
// [Title, Image Source URL],
// the comma at the end is important!
// You can't add more items because there are only 12 placeholders on the dashboard
// but you can replace the titles and the images with anything you want.
var aIMG = [
  [
  "", 
    "https://radar.weather.gov/ridge/standard/CONUS-LARGE_loop.gif", 
    "https://radar.weather.gov/ridge/standard/CONUS_loop.gif",
    "https://www.wpc.ncep.noaa.gov/noaa/noaa.gif",
    "https://www.wpc.ncep.noaa.gov/basicwx/94fndfd.gif",
  ],
  [
    "LOCAL RADAR (inverted)",
    "invert|https://radar.weather.gov/ridge/standard/KSOX_loop.gif",
    "invert|https://s.w-x.co/staticmaps/wu/wxtype/county_loc/bfl/animate.png",
  ],
  [
    "Lightning",
    "https://images.lightningmaps.org/blitzortung/america/index.php?animation=usa",
    "https://www.blitzortung.org/en/Images/image_b_ca.png",  
    "https://www.spc.noaa.gov/products/outlook/day1otlk_1300.png",
    "https://www.spc.noaa.gov/products/outlook/day2otlk_1730.png",
    "https://www.spc.noaa.gov/products/outlook/day3otlk_0730.png",
    "https://www.spc.noaa.gov/products/outlook/day48prob_1000.gif",
   
   
  ],
  [
    "ISS POSITION",
    "https://www.heavens-above.com/orbitdisplay.aspx?icon=iss&width=600&height=300&mode=M&satid=25544",
    "https://www.hamqsl.com/solarmuf.php",
    "https://services.swpc.noaa.gov/images/animations/ovation/north/latest.jpg",
    
  ],
  [
    "SAT Pacific",
    "https://cdn.star.nesdis.noaa.gov/GOES18/ABI/SECTOR/tpw/GEOCOLOR/GOES18-TPW-GEOCOLOR-900x540.gif",
    
  ],
  [
    "SAT Local",
    "https://cdn.star.nesdis.noaa.gov/GOES18/GLM/SECTOR/psw/EXTENT3/GOES18-PSW-EXTENT3-600x600.gif",
  ],
  [
    "Sun/Moon",
    
    "https://umbra.nascom.nasa.gov/images/latest_aia_304.gif",
    "https://umbra.nascom.nasa.gov/images/latest_aia_1700.gif",
    "https://www.moonmodule.com/cs/dm/hn.gif",
    "https://wave.marineweather.net/itide/tides/png/ca_san_diego_san_diego_bay.png?x=1796075277",
    "https://services.swpc.noaa.gov/images/flares/carrington/primary/094/latest/png",
  
  ],
  [
    "Space",
    
    "https://services.swpc.noaa.gov/images/animations/enlil/latest.jpg", 
    "https://services.swpc.noaa.gov/images/animations/d-rap/global/latest.png",
    "https://services.swpc.noaa.gov/images/animations/geoelectric/US-Canada/EmapGraphics_1m/latest.png", 
    "https://img.propagation.dr2w.de/n-america/10M/dr2w_animation_10M.gif",
    "https://img.propagation.dr2w.de/n-america/20M/dr2w_animation_20M.gif",
    "https://img.propagation.dr2w.de/n-america/40M/dr2w_animation_40M.gif",
  ],
  [
    "Forcast", 
    "https://www.weather.gov/images/sgx/WxStory/WeatherStory3.png",
    "https://www.weather.gov/images/sgx/WxStory/WeatherStory1.png",
    "https://www.weather.gov/wwamap/png/sgx.png",
    "https://www.wpc.ncep.noaa.gov/noaa/noaa.gif",
    "https://data.mesonet.org/data/public/noaa/metar/maps/realtime/latest.tair.png",
    "https://www.weather.gov/images/crh/dhs/wwa_population.png",
    "https://www.cpc.ncep.noaa.gov/products/stratosphere/uv_index/uvi_map.gif",
    "https://forecast.weather.gov/wwamap/png/US.png",
    
  ],
  [
    "I-15",
    "iframe|https://cwwp2.dot.ca.gov/vm/loc/d8/i15301temeculaparkway.htm",
    "iframe|https://cwwp2.dot.ca.gov/vm/loc/d8/i1529705minosdcountyline.htm",
    "iframe|https://cwwp2.dot.ca.gov/vm/loc/d8/i21523015215interchange.htm",
  ],
  [
    "Fire Hurricane", 
    "https://droughtmonitor.unl.edu/data/png/20261124/20261124_conus_none.png",
    "https://www.cpc.ncep.noaa.gov/products/expert_assessment/month_drought.png?v=261130-2015",
    "https://www.nhc.noaa.gov/xgtwo/resize/xgtwo_pac_7d0_w1600.png",
    "https://www.nhc.noaa.gov/xgtwo/resize/xgtwo_pac_2d0_w1600.png",
    "https://www.spc.noaa.gov/climo/reports/today_filtered.gif",
    "https://www.spc.noaa.gov/products/exper/fire_wx/imgs/day8otlk_fire.gif",
    "https://www.spc.noaa.gov/products/exper/fire_wx/imgs/day38otlk_fire.gif",
  ],
  [
    "HF PROPAGATION",
    "https://www.tvcomm.co.uk/g7izu/Autosave/ATL_HF10_AutoSave.JPG",
    "https://www.tvcomm.co.uk/g7izu/Autosave/NA_ES_AutoSave.JPG",
    "https://hamqsl.com/solar101vhf.php",
    "https://hamqsl.com/solar100sc.php",
    "https://hamqsl.com/solarpich.php",
    "http://192.168.1.141:8080/get_capture.bmp",
   
],
];

// Image rotation intervals in milliseconds per tile - If the line below is commented, all tiles will be rotated every 30000 milliseconds (30s)
var tileDelay = [
  11200,
  10000,
  11000,
  10100,
  10200,
  10500,
  10300,
  10600,
  30400,
  60700,
  60900,
  10800
];

// RSS feed items
// Structure is [feed URL, refresh interval in minutes]
var aRSS = [
 // ["https://www.amsat.org/feed/", 60],           // Example RSS feed, refresh every 60 minutes
 // ["https://daily.hamweekly.com/atom.xml", 120], 
  ["https://forecast.weather.gov/xml/current_obs/KNFG.rss", 5],         //pendletom
  ["https://forecast.weather.gov/xml/current_obs/KF70.rss", 5],         //french valley
  ["https://forecast.weather.gov/xml/current_obs/KL18.rss", 5],         //fallbrook
  ["https://forecast.weather.gov/xml/current_obs/KRIV.rss", 5],         //March
  ["https://forecast.weather.gov/xml/current_obs/KOKB.rss", 5],         //Oside 
  ["https://forecast.weather.gov/xml/current_obs/KRAL.rss", 5],         //Riverside
  ["https://forecast.weather.gov/xml/current_obs/KSAN.rss", 5],         //San Diego
  ["https://forecast.weather.gov/xml/current_obs/KNKX.rss", 5],         //Miramar
  ["https://www.nhc.noaa.gov/gis-ep.xml", 5],
  ["https://www.nhc.noaa.gov/index-ep.xml", 5]
  
  ];
