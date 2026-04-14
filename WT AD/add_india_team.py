# add_india_team.py
import xml.etree.ElementTree as ET
from xml.dom import minidom

# Parse existing cricket.xml
tree = ET.parse("cricket.xml")
root = tree.getroot()

# Add India team
team_india = ET.SubElement(root, "Team", country="India")

player = ET.SubElement(team_india, "player")
player.text = "Virat Kohli"

runs = ET.SubElement(team_india, "runs")
runs.text = "12898"

wicket = ET.SubElement(team_india, "wicket")
wicket.text = "4"

# Pretty print and save
xml_str = minidom.parseString(ET.tostring(root)).toprettyxml(indent="   ")

with open("cricket.xml", "w") as f:
    f.write(xml_str)

print("India team added to cricket.xml successfully!")
print(xml_str)