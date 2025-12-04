#!/usr/bin/env node

const fs = require("fs-extra");
const path = require("path");
const { replaceInFile } = require("replace-in-file");
const inquirer = require("inquirer");

(async () => {
  console.log("\n🚀 React Native Project Setup Script (Enhanced)\n");

  const answers = await inquirer.prompt([
    { name: "appName", message: "Enter your App Name:" },
    { 
      name: "bundleId", 
      message: "Enter Android/iOS Bundle ID (example: com.projectname):" 
    },
  ]);

  const { appName, bundleId } = answers;
  const projectRoot = process.cwd();

  // Read original app name before updating
  const appJsonPath = path.join(projectRoot, "app.json");
  const originalAppJson = fs.readJsonSync(appJsonPath);
  const oldAppName = originalAppJson.name;

  // Dynamically read old package name from build.gradle
  const appBuildGradle = path.join(projectRoot, "android/app/build.gradle");
  let oldPackage = "com.rnboilerplate"; // fallback default
  
  if (fs.existsSync(appBuildGradle)) {
    const buildGradleContent = fs.readFileSync(appBuildGradle, 'utf8');
    const appIdMatch = buildGradleContent.match(/applicationId\s+"([^"]+)"/);
    if (appIdMatch) {
      oldPackage = appIdMatch[1];
      console.log(`📦 Detected current package: ${oldPackage}`);
    }
  }

  const newPackage = bundleId;

  console.log(`\n📝 Renaming from "${oldAppName}" to "${appName}"`);
  console.log(`📦 Changing package from "${oldPackage}" to "${newPackage}"\n`);

  // --------------------------------------------------------------------------------------
  // 0. Create backup (optional but recommended)
  // --------------------------------------------------------------------------------------
  const createBackup = await inquirer.prompt([
    {
      type: "confirm",
      name: "backup",
      message: "Create backup before renaming? (Recommended)",
      default: true
    }
  ]);

  if (createBackup.backup) {
    const backupDir = path.join(projectRoot, `backup-${Date.now()}`);
    try {
      fs.copySync(projectRoot, backupDir, {
        filter: (src) => {
          const relativePath = path.relative(projectRoot, src);
          return !relativePath.startsWith('node_modules') && 
                 !relativePath.startsWith('backup-') &&
                 !relativePath.startsWith('android/build') &&
                 !relativePath.startsWith('android/.gradle') &&
                 !relativePath.startsWith('ios/build') &&
                 !relativePath.startsWith('ios/Pods');
        }
      });
      console.log(`✅ Backup created at: ${backupDir}\n`);
    } catch (err) {
      console.log("⚠️ Backup failed, continuing anyway...\n");
    }
  }

  // --------------------------------------------------------------------------------------
  // 1. Update app.json
  // --------------------------------------------------------------------------------------
  originalAppJson.name = appName;
  originalAppJson.displayName = appName;
  fs.writeJsonSync(appJsonPath, originalAppJson, { spaces: 2 });
  console.log("✅ app.json updated");

  // --------------------------------------------------------------------------------------
  // 2. Update package.json name
  // --------------------------------------------------------------------------------------
  const packageJsonPath = path.join(projectRoot, "package.json");
  const packageJson = fs.readJsonSync(packageJsonPath);
  packageJson.name = appName.replace(/\s+/g, "-").toLowerCase();
  fs.writeJsonSync(packageJsonPath, packageJson, { spaces: 2 });
  console.log("✅ package.json updated");

  // --------------------------------------------------------------------------------------
  // 3. Update index.js - AppRegistry
  // --------------------------------------------------------------------------------------
  const indexJsPath = path.join(projectRoot, "index.js");
  if (fs.existsSync(indexJsPath)) {
    await replaceInFile({
      files: indexJsPath,
      from: new RegExp(`AppRegistry\\.registerComponent\\(['"](.*?)['"]`, "g"),
      to: `AppRegistry.registerComponent('${appName}'`,
    });
    console.log("✅ index.js AppRegistry updated");
  }

  // --------------------------------------------------------------------------------------
  // 4. Update Android build.gradle
  // --------------------------------------------------------------------------------------
  await replaceInFile({
    files: appBuildGradle,
    from: [
      /applicationId "(.*?)"/g,
      /namespace "(.*?)"/g,
      /resValue "string", "build_config_package", "(.*?)"/g
    ],
    to: [
      `applicationId "${newPackage}"`,
      `namespace "${newPackage}"`,
      `resValue "string", "build_config_package", "${newPackage}"`
    ],
  });

  console.log("✅ build.gradle updated");

  // --------------------------------------------------------------------------------------
  // 5. Update AndroidManifest.xml
  // --------------------------------------------------------------------------------------
  const manifestPath = path.join(projectRoot, "android/app/src/main/AndroidManifest.xml");
  if (fs.existsSync(manifestPath)) {
    await replaceInFile({
      files: manifestPath,
      from: new RegExp(oldPackage, "g"),
      to: newPackage,
    });
    console.log("✅ AndroidManifest.xml updated");
  }

  // --------------------------------------------------------------------------------------
  // 6. Move Android Java/Kotlin package folder
  // --------------------------------------------------------------------------------------
  const oldPath = path.join(
    projectRoot,
    "android/app/src/main/java",
    ...oldPackage.split(".")
  );

  const newPath = path.join(
    projectRoot,
    "android/app/src/main/java",
    ...newPackage.split(".")
  );

  if (fs.existsSync(oldPath)) {
    fs.ensureDirSync(newPath);
    fs.copySync(oldPath, newPath);
    fs.removeSync(oldPath);
    console.log("✅ Android package folder moved");
  } else {
    console.log("⚠️ Old package folder missing — skipping folder move");
  }

  // --------------------------------------------------------------------------------------
  // 7. Update package name in all .kt and .java files
  // --------------------------------------------------------------------------------------
  const srcGlob = `${path.join(
    projectRoot,
    "android/app/src/main/java"
  )}/**/*.{kt,java}`.replace(/\\/g, "/");

  await replaceInFile({
    files: srcGlob,
    from: new RegExp(oldPackage, "g"),
    to: newPackage,
  });

  console.log("✅ Kotlin/Java files updated");

  // --------------------------------------------------------------------------------------
  // 7.5 Update MainActivity.kt - getMainComponentName() 
  // --------------------------------------------------------------------------------------
  const mainActivityPaths = [
    path.join(projectRoot, "android/app/src/main/java", ...newPackage.split("."), "MainActivity.kt"),
    path.join(projectRoot, "android/app/src/main/java", ...newPackage.split("."), "MainActivity.java"),
  ];

  for (const mainActivityPath of mainActivityPaths) {
    if (fs.existsSync(mainActivityPath)) {
      await replaceInFile({
        files: mainActivityPath,
        from: /override fun getMainComponentName\(\): String = ".*?"/g,
        to: `override fun getMainComponentName(): String = "${appName}"`,
      });
      
      // Also handle Java syntax
      await replaceInFile({
        files: mainActivityPath,
        from: /protected String getMainComponentName\(\) \{\s*return ".*?";/g,
        to: `protected String getMainComponentName() {\n    return "${appName}";`,
      });
      
      console.log("✅ MainActivity component name updated");
      break;
    }
  }

  // --------------------------------------------------------------------------------------
  // 8. Update Android app_name in strings.xml
  // --------------------------------------------------------------------------------------
  const stringsXml = path.join(
    projectRoot,
    "android/app/src/main/res/values/strings.xml"
  );

  if (fs.existsSync(stringsXml)) {
    await replaceInFile({
      files: stringsXml,
      from: /<string name="app_name">.*?<\/string>/g,
      to: `<string name="app_name">${appName}</string>`,
    });
    console.log("✅ strings.xml app_name updated");
  }

  // Update Android splash/launch screen related files
  const splashActivityPath = path.join(projectRoot, "android/app/src/main/res/values/styles.xml");
  if (fs.existsSync(splashActivityPath)) {
    const stylesContent = fs.readFileSync(splashActivityPath, 'utf8');
    if (stylesContent.includes(oldAppName)) {
      await replaceInFile({
        files: splashActivityPath,
        from: new RegExp(oldAppName, "g"),
        to: appName,
      });
      console.log("✅ styles.xml updated");
    }
  }

  // --------------------------------------------------------------------------------------
  // 9. iOS Updates
  // --------------------------------------------------------------------------------------
  const iosDirectory = path.join(projectRoot, "ios");
  
  if (fs.existsSync(iosDirectory)) {
    // Update AppDelegate.swift - moduleName
    const appDelegateSwift = path.join(iosDirectory, oldAppName, "AppDelegate.swift");
    const appDelegateMm = path.join(iosDirectory, oldAppName, "AppDelegate.mm");
    
    // For Swift AppDelegate
    if (fs.existsSync(appDelegateSwift)) {
      await replaceInFile({
        files: appDelegateSwift,
        from: /withModuleName:\s*".*?"/g,
        to: `withModuleName: "${appName}"`,
      });
      console.log("✅ AppDelegate.swift moduleName updated");
    }
    
    // For Objective-C AppDelegate
    if (fs.existsSync(appDelegateMm)) {
      await replaceInFile({
        files: appDelegateMm,
        from: /moduleName:@".*?"/g,
        to: `moduleName:@"${appName}"`,
      });
      console.log("✅ AppDelegate.mm moduleName updated");
    }

    // Update LaunchScreen.storyboard
    const launchScreenPath = path.join(iosDirectory, oldAppName, "LaunchScreen.storyboard");
    if (fs.existsSync(launchScreenPath)) {
      await replaceInFile({
        files: launchScreenPath,
        from: new RegExp(`text="${oldAppName}"`, "g"),
        to: `text="${appName}"`,
      });
      console.log("✅ LaunchScreen.storyboard updated");
    }

    // Find .xcodeproj folder
    const xcodeprojFolder = fs
      .readdirSync(iosDirectory)
      .find((file) => file.endsWith(".xcodeproj"));

    if (xcodeprojFolder) {
      const oldXcodeproj = xcodeprojFolder;
      const newXcodeproj = `${appName}.xcodeproj`;

      // Update project.pbxproj bundle identifier
      const iosPbxProj = path.join(iosDirectory, oldXcodeproj, "project.pbxproj");
      await replaceInFile({
        files: iosPbxProj,
        from: new RegExp(oldPackage, "g"),
        to: newPackage,
      });

      // Update product name in pbxproj
      await replaceInFile({
        files: iosPbxProj,
        from: new RegExp(oldAppName, "g"),
        to: appName,
      });

      console.log("✅ project.pbxproj updated");

      // Rename .xcodeproj folder if name changed
      if (oldXcodeproj !== newXcodeproj) {
        const oldXcodeprojPath = path.join(iosDirectory, oldXcodeproj);
        const newXcodeprojPath = path.join(iosDirectory, newXcodeproj);
        fs.renameSync(oldXcodeprojPath, newXcodeprojPath);
        console.log(`✅ Renamed ${oldXcodeproj} → ${newXcodeproj}`);
      }

      // Update xcscheme files
      const schemesPath = path.join(iosDirectory, newXcodeproj, "xcshareddata/xcschemes");
      if (fs.existsSync(schemesPath)) {
        const schemes = fs.readdirSync(schemesPath).filter(f => f.endsWith('.xcscheme'));
        
        for (const scheme of schemes) {
          const schemePath = path.join(schemesPath, scheme);
          await replaceInFile({
            files: schemePath,
            from: new RegExp(oldAppName, "g"),
            to: appName,
          });

          // Rename scheme file if needed
          if (scheme.includes(oldAppName)) {
            const newSchemeName = scheme.replace(oldAppName, appName);
            fs.renameSync(schemePath, path.join(schemesPath, newSchemeName));
            console.log(`✅ Renamed scheme: ${scheme} → ${newSchemeName}`);
          }
        }
      }

      // Find and rename .xcworkspace if exists
      const xcworkspaceFolder = fs
        .readdirSync(iosDirectory)
        .find((file) => file.endsWith(".xcworkspace"));

      if (xcworkspaceFolder && xcworkspaceFolder !== `${appName}.xcworkspace`) {
        const oldWorkspacePath = path.join(iosDirectory, xcworkspaceFolder);
        const newWorkspacePath = path.join(iosDirectory, `${appName}.xcworkspace`);
        fs.renameSync(oldWorkspacePath, newWorkspacePath);
        console.log(`✅ Renamed ${xcworkspaceFolder} → ${appName}.xcworkspace`);
      }

      // Rename iOS project folder
      const oldIosFolder = path.join(iosDirectory, oldAppName);
      const newIosFolder = path.join(iosDirectory, appName);
      
      if (fs.existsSync(oldIosFolder) && oldAppName !== appName) {
        fs.renameSync(oldIosFolder, newIosFolder);
        console.log(`✅ iOS project folder renamed: ${oldAppName} → ${appName}`);
      }

      // Update Info.plist
      const infoPlistPath = path.join(newIosFolder, "Info.plist");
      if (fs.existsSync(infoPlistPath)) {
        await replaceInFile({
          files: infoPlistPath,
          from: [
            /<key>CFBundleDisplayName<\/key>\s*<string>.*?<\/string>/g,
            /<key>CFBundleName<\/key>\s*<string>.*?<\/string>/g
          ],
          to: [
            `<key>CFBundleDisplayName</key>\n\t<string>${appName}</string>`,
            `<key>CFBundleName</key>\n\t<string>${appName}</string>`
          ],
        });
        console.log("✅ Info.plist updated");
      }

      // Update Podfile
      const podfilePath = path.join(iosDirectory, "Podfile");
      if (fs.existsSync(podfilePath)) {
        await replaceInFile({
          files: podfilePath,
          from: new RegExp(`target ['"]${oldAppName}['"]`, "g"),
          to: `target '${appName}'`,
        });
        console.log("✅ Podfile target updated");
      }

    } else {
      console.log("⚠️ No .xcodeproj found — skipping iOS updates");
    }
  }

  // --------------------------------------------------------------------------------------
  // 10. Update Android settings.gradle - rootProject.name
  // --------------------------------------------------------------------------------------
  const settingsGradlePath = path.join(projectRoot, "android/settings.gradle");
  if (fs.existsSync(settingsGradlePath)) {
    await replaceInFile({
      files: settingsGradlePath,
      from: /rootProject\.name\s*=\s*['"].*?['"]/g,
      to: `rootProject.name = '${appName}'`,
    });
    console.log("✅ settings.gradle rootProject.name updated");
  }

  // --------------------------------------------------------------------------------------
  // 11. Check for Firebase config files
  // --------------------------------------------------------------------------------------
  const googleServicesAndroid = path.join(projectRoot, "android/app/google-services.json");
  const googleServicesIos = path.join(projectRoot, "ios/GoogleService-Info.plist");

  let firebaseWarning = false;
  if (fs.existsSync(googleServicesAndroid) || fs.existsSync(googleServicesIos)) {
    firebaseWarning = true;
  }
  
  // --------------------------------------------------------------------------------------
  // 12. Update app.config.js or app.config.ts (if exists)
  // --------------------------------------------------------------------------------------
  const appConfigJs = path.join(projectRoot, "app.config.js");
  const appConfigTs = path.join(projectRoot, "app.config.ts");
  
  if (fs.existsSync(appConfigJs)) {
    await replaceInFile({
      files: appConfigJs,
      from: [
        /name:\s*['"].*?['"]/g,
        /slug:\s*['"].*?['"]/g,
      ],
      to: [
        `name: '${appName}'`,
        `slug: '${appName.toLowerCase().replace(/\s+/g, '-')}'`,
      ],
    });
    console.log("✅ app.config.js updated");
  } else if (fs.existsSync(appConfigTs)) {
    await replaceInFile({
      files: appConfigTs,
      from: [
        /name:\s*['"].*?['"]/g,
        /slug:\s*['"].*?['"]/g,
      ],
      to: [
        `name: '${appName}'`,
        `slug: '${appName.toLowerCase().replace(/\s+/g, '-')}'`,
      ],
    });
    console.log("✅ app.config.ts updated");
  }

  // --------------------------------------------------------------------------------------
  // 13. Update react-native.config.js (if exists)
  // --------------------------------------------------------------------------------------
  const rnConfigPath = path.join(projectRoot, "react-native.config.js");
  if (fs.existsSync(rnConfigPath)) {
    const rnConfigContent = fs.readFileSync(rnConfigPath, 'utf8');
    if (rnConfigContent.includes(oldAppName)) {
      await replaceInFile({
        files: rnConfigPath,
        from: new RegExp(oldAppName, "g"),
        to: appName,
      });
      console.log("✅ react-native.config.js updated");
    }
  }

  // --------------------------------------------------------------------------------------
  // 14. Update .env files (if exists)
  // --------------------------------------------------------------------------------------
  const envFiles = ['.env.dev', '.env.prod', '.env.uat'];
  let envUpdated = false;
  
  for (const envFile of envFiles) {
    const envPath = path.join(projectRoot, envFile);
    if (fs.existsSync(envPath)) {
      const envContent = fs.readFileSync(envPath, 'utf8');
      if (envContent.includes(oldAppName) || envContent.includes(oldPackage)) {
        await replaceInFile({
          files: envPath,
          from: [
            new RegExp(oldAppName, "g"),
            new RegExp(oldPackage, "g")
          ],
          to: [appName, newPackage],
        });
        envUpdated = true;
      }
    }
  }
  if (envUpdated) {
    console.log("✅ .env files updated");
  }

  // --------------------------------------------------------------------------------------
  // 15. Clean old package directories (Android)
  // --------------------------------------------------------------------------------------
  const oldPackagePath = path.join(
    projectRoot,
    "android/app/src/main/java",
    ...oldPackage.split(".")
  );
  
  // Remove parent directories if empty after moving
  if (fs.existsSync(oldPackagePath)) {
    try {
      fs.removeSync(oldPackagePath);
      console.log("✅ Old Android package directories cleaned");
    } catch (err) {
      console.log("⚠️ Could not remove old package directories");
    }
  }

  // --------------------------------------------------------------------------------------
  // 16. Update gradle.properties (if has custom properties)
  // --------------------------------------------------------------------------------------
  const gradlePropsPath = path.join(projectRoot, "android/gradle.properties");
  if (fs.existsSync(gradlePropsPath)) {
    const propsContent = fs.readFileSync(gradlePropsPath, 'utf8');
    if (propsContent.includes(oldAppName) || propsContent.includes(oldPackage)) {
      await replaceInFile({
        files: gradlePropsPath,
        from: [
          new RegExp(oldAppName, "g"),
          new RegExp(oldPackage, "g")
        ],
        to: [appName, newPackage],
      });
      console.log("✅ gradle.properties updated");
    }
  }

  // --------------------------------------------------------------------------------------
  // Done
  // --------------------------------------------------------------------------------------
  console.log(`\n🎉 Project successfully renamed to "${appName}"`);
  console.log(`📦 Bundle ID updated to "${newPackage}"`);
  
  if (firebaseWarning) {
    console.log(`\n⚠️  IMPORTANT: Firebase Configuration Detected!`);
    console.log(`   Please update these files with new bundle ID:`);
    if (fs.existsSync(googleServicesAndroid)) {
      console.log(`   • android/app/google-services.json`);
    }
    if (fs.existsSync(googleServicesIos)) {
      console.log(`   • ios/GoogleService-Info.plist`);
    }
    console.log(`   Download new config files from Firebase Console\n`);
  }

  console.log(`\n👉 Next Steps:`);
  console.log(`   1. Delete node_modules and reinstall:`);
  console.log(`      rm -rf node_modules && npm install`);
  console.log(`   2. Clean iOS build:`);
  console.log(`      cd ios && pod deintegrate && pod install && cd ..`);
  console.log(`   3. Clean Android build:`);
  console.log(`      cd android && ./gradlew clean && cd ..`);
  console.log(`   4. Clear Metro bundler cache:`);
  console.log(`      npx react-native start --reset-cache`);
  console.log(`   5. Rebuild and test on both platforms\n`);
  console.log(`💡 Tips:`);
  console.log(`   • Delete build folders: ios/build, android/build`);
  console.log(`   • If issues persist, restore from backup folder`);
  console.log(`   • Check Xcode project settings manually for iOS\n`);
})();