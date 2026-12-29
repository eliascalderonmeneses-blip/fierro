# Agrega la tarjeta y la prueba al proyecto que genera Capacitor.
require 'xcodeproj'
p = Xcodeproj::Project.open('ios/App/App.xcodeproj')
app = p.targets.find { |t| t.name == 'App' }
g = p.new_group('Nativo', '../../nativo')
ref = Hash.new { |h, n| h[n] = g.new_file(n) }
app.add_file_references([ref['Descanso.swift'], ref['PantallaVC.swift']])
base = { 'SWIFT_VERSION' => '5.0', 'IPHONEOS_DEPLOYMENT_TARGET' => '17.0', 'MARKETING_VERSION' => '1.0', 'CURRENT_PROJECT_VERSION' => '1', 'TARGETED_DEVICE_FAMILY' => '1' }
app.build_configurations.each { |c| c.build_settings.merge!(base) }

w = p.new_target(:app_extension, 'Tarjeta', :ios, '17.0', nil, :swift)
w.add_file_references([ref['Descanso.swift'], ref['Tarjeta.swift']])
w.build_configurations.each { |c| c.build_settings.merge!(base.merge(
  'PRODUCT_NAME' => 'Tarjeta', 'PRODUCT_BUNDLE_IDENTIFIER' => 'app.fierro.personal.tarjeta', 'INFOPLIST_FILE' => '../../nativo/Tarjeta.plist',
  'GENERATE_INFOPLIST_FILE' => 'NO', 'SKIP_INSTALL' => 'YES', 'APPLICATION_EXTENSION_API_ONLY' => 'YES',
  'LD_RUNPATH_SEARCH_PATHS' => ['$(inherited)', '@executable_path/Frameworks', '@executable_path/../../Frameworks'])) }
app.add_dependency(w)
f = app.new_copy_files_build_phase('Extensiones'); f.symbol_dst_subfolder_spec = :plug_ins
f.add_file_reference(w.product_reference).settings = { 'ATTRIBUTES' => ['RemoveHeadersOnCopy'] }

u = p.new_target(:ui_test_bundle, 'Prueba', :ios, '17.0', nil, :swift)
u.add_file_references([ref['PruebaUI.swift']])
u.build_configurations.each { |c| c.build_settings.merge!(base.merge('PRODUCT_NAME' => 'Prueba', 'PRODUCT_BUNDLE_IDENTIFIER' => 'app.fierro.prueba', 'GENERATE_INFOPLIST_FILE' => 'YES', 'TEST_TARGET_NAME' => 'App')) }
u.add_dependency(app)
p.save

s = Xcodeproj::XCScheme.new
s.add_build_target(app); s.set_launch_target(app); s.save_as(p.path, 'Fierro', true)
s = Xcodeproj::XCScheme.new
s.add_build_target(app); s.add_test_target(u); s.set_launch_target(app); s.save_as(p.path, 'Prueba', true)
